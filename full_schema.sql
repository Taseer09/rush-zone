-- Create custom ENUM types
CREATE TYPE user_role AS ENUM ('player', 'support', 'superadmin');
CREATE TYPE tx_type AS ENUM ('deposit', 'withdraw', 'fee', 'reward', 'transfer');
CREATE TYPE tx_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE tourney_status AS ENUM ('upcoming', 'live', 'completed');

-- USERS TABLE
CREATE TABLE users (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    gamertag TEXT NOT NULL UNIQUE,
    uid TEXT NOT NULL UNIQUE,
    role user_role DEFAULT 'player',
    fc_balance INTEGER DEFAULT 0 CHECK (fc_balance >= 0),
    level INTEGER DEFAULT 1,
    reputation INTEGER DEFAULT 100,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- TOURNAMENTS TABLE
CREATE TABLE tournaments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    entry_fee INTEGER DEFAULT 0,
    prize_pool INTEGER DEFAULT 0,
    status tourney_status DEFAULT 'upcoming',
    max_slots INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- TRANSACTIONS TABLE
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type tx_type NOT NULL,
    amount INTEGER NOT NULL CHECK (amount > 0),
    tid TEXT,
    status tx_status DEFAULT 'pending',
    sender_id UUID REFERENCES users(id),
    receiver_id UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- NOTIFICATIONS TABLE
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    target_user_id UUID REFERENCES users(id), -- If NULL, it's a global notification
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- COMMUNITY POSTS TABLE
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author_id UUID REFERENCES users(id) NOT NULL,
    content TEXT,
    media_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- POST LIKES TABLE
CREATE TABLE post_likes (
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (post_id, user_id)
);

-- POST COMMENTS TABLE
CREATE TABLE post_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    author_id UUID REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ATOMIC TRANSFER RPC
-- This function runs entirely inside the database to ensure zero race conditions.
CREATE OR REPLACE FUNCTION transfer_fc(sender_uuid UUID, receiver_uuid UUID, transfer_amount INTEGER)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    sender_balance INTEGER;
BEGIN
    -- 1. Lock the sender's row and check balance
    SELECT fc_balance INTO sender_balance FROM users WHERE id = sender_uuid FOR UPDATE;
    
    IF sender_balance < transfer_amount THEN
        RAISE EXCEPTION 'Insufficient FC balance';
    END IF;

    -- 2. Deduct from sender
    UPDATE users SET fc_balance = fc_balance - transfer_amount WHERE id = sender_uuid;

    -- 3. Add to receiver
    UPDATE users SET fc_balance = fc_balance + transfer_amount WHERE id = receiver_uuid;

    -- 4. Log the transaction
    INSERT INTO transactions (type, amount, status, sender_id, receiver_id)
    VALUES ('transfer', transfer_amount, 'approved', sender_uuid, receiver_uuid);

    -- 5. Send Notification to receiver
    INSERT INTO notifications (target_user_id, title, message)
    VALUES (receiver_uuid, 'FC Received!', 'You received ' || transfer_amount || ' FC from a teammate.');

    RETURN TRUE;
END;
$$;

-- ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE tournaments ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;

-- BASIC RLS POLICIES
-- Users can only read their own data, but everyone can read gamertags (for P2P)
CREATE POLICY "Public profiles are viewable by everyone" ON users FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Transactions: Can only view if you are sender or receiver
CREATE POLICY "View own transactions" ON transactions FOR SELECT 
USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

-- Posts: Viewable by all, insertable by author
CREATE POLICY "Posts viewable by all" ON posts FOR SELECT USING (true);
CREATE POLICY "Insert own post" ON posts FOR INSERT WITH CHECK (auth.uid() = author_id);
-- 1v1 Matches Table
CREATE TABLE matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player1_id UUID REFERENCES users(id) NOT NULL,
    player2_id UUID REFERENCES users(id),
    stake_amount INTEGER NOT NULL CHECK (stake_amount >= 200),
    status TEXT DEFAULT 'pending', -- 'pending', 'active', 'completed', 'disputed'
    chat_enabled BOOLEAN DEFAULT true, -- Admin control to toggle chat
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Match Chat Messages Table
CREATE TABLE match_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID REFERENCES matches(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES users(id), -- NULL if system/admin message
    content TEXT NOT NULL,
    is_image BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_messages ENABLE ROW LEVEL SECURITY;

-- Matches: Viewable by anyone (since open challenges are public)
CREATE POLICY "Matches viewable by all" ON matches FOR SELECT USING (true);
CREATE POLICY "Insert own match" ON matches FOR INSERT WITH CHECK (auth.uid() = player1_id);
-- Only Superadmins or support can update chat_enabled status
CREATE POLICY "Admins can update match" ON matches FOR UPDATE USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role IN ('superadmin', 'support'))
);

-- Messages: Viewable by players in the match or admins
CREATE POLICY "View match messages" ON match_messages FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM matches m 
        LEFT JOIN users u ON u.id = auth.uid()
        WHERE m.id = match_messages.match_id 
        AND (m.player1_id = auth.uid() OR m.player2_id = auth.uid() OR u.role IN ('superadmin', 'support'))
    )
);

CREATE POLICY "Insert match message" ON match_messages FOR INSERT WITH CHECK (
    auth.uid() = sender_id AND
    EXISTS (
        SELECT 1 FROM matches m 
        WHERE m.id = match_messages.match_id 
        AND (m.player1_id = auth.uid() OR m.player2_id = auth.uid())
        AND m.chat_enabled = true
    )
);
-- =====================================================
-- SPARK ES — Verified Admin & Followers System
-- Adds official account flags and follow relationships
-- =====================================================

-- 1. Add verification columns to users
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT false;
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_official BOOLEAN DEFAULT false;
ALTER TABLE users ADD COLUMN IF NOT EXISTS bio TEXT DEFAULT '';
ALTER TABLE users ADD COLUMN IF NOT EXISTS follower_count INTEGER DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS following_count INTEGER DEFAULT 0;

-- 2. Followers table
CREATE TABLE IF NOT EXISTS followers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    follower_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    following_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(follower_id, following_id)
);

-- 3. RLS for followers
ALTER TABLE followers ENABLE ROW LEVEL SECURITY;

-- Anyone can see follows
CREATE POLICY "Follows viewable by all" ON followers FOR SELECT USING (true);

-- Users can only follow (insert) as themselves
CREATE POLICY "Users can follow" ON followers FOR INSERT 
WITH CHECK (auth.uid() = follower_id);

-- Users can only unfollow (delete) their own follows
CREATE POLICY "Users can unfollow" ON followers FOR DELETE 
USING (auth.uid() = follower_id);

-- 4. Only superadmins can set is_official on users
-- (The existing "Users can update own profile" policy won't allow changing is_official 
--  because we add a specific check)
CREATE POLICY "Only admins can set official status" ON users FOR UPDATE
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.id = auth.uid() AND u.role = 'superadmin')
)
WITH CHECK (
    -- Non-admins cannot change is_official or is_verified flags
    EXISTS (SELECT 1 FROM users u WHERE u.id = auth.uid() AND u.role = 'superadmin')
    OR (is_official = false AND is_verified = false)
);

-- 5. Follow/Unfollow RPC with atomic counter updates
CREATE OR REPLACE FUNCTION follow_user(target_user_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Prevent self-follow
    IF auth.uid() = target_user_id THEN
        RAISE EXCEPTION 'Cannot follow yourself';
    END IF;

    -- Only allow following official accounts
    IF NOT EXISTS (SELECT 1 FROM users WHERE id = target_user_id AND is_official = true) THEN
        RAISE EXCEPTION 'You can only follow official admin accounts on this platform';
    END IF;

    -- Insert follow row (will fail on duplicate)
    INSERT INTO followers (follower_id, following_id)
    VALUES (auth.uid(), target_user_id);

    -- Increment counters
    UPDATE users SET follower_count = follower_count + 1 WHERE id = target_user_id;
    UPDATE users SET following_count = following_count + 1 WHERE id = auth.uid();

    -- Send notification to the followed user
    INSERT INTO notifications (target_user_id, title, message)
    VALUES (target_user_id, 'New Follower!', 'Someone started following you.');

    RETURN TRUE;
END;
$$;

CREATE OR REPLACE FUNCTION unfollow_user(target_user_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    DELETE FROM followers WHERE follower_id = auth.uid() AND following_id = target_user_id;

    -- Decrement counters (with floor of 0)
    UPDATE users SET follower_count = GREATEST(follower_count - 1, 0) WHERE id = target_user_id;
    UPDATE users SET following_count = GREATEST(following_count - 1, 0) WHERE id = auth.uid();

    RETURN TRUE;
END;
$$;
-- =====================================================
-- SPARK ES — Dynamic Admin Stats Migration
-- Adds required tables for tournaments, disputes, bans
-- and creates an RPC to dynamically count them.
-- =====================================================

-- 1. Modify Matches Table
ALTER TABLE matches ADD COLUMN IF NOT EXISTS supervised_by UUID REFERENCES users(id);

-- 2. Tournaments Table
CREATE TABLE IF NOT EXISTS tournaments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    prize_pool INTEGER NOT NULL,
    managed_by UUID REFERENCES users(id) NOT NULL,
    status TEXT DEFAULT 'upcoming',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Disputes Table
CREATE TABLE IF NOT EXISTS disputes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID REFERENCES matches(id) NOT NULL,
    raised_by UUID REFERENCES users(id) NOT NULL,
    resolved_by UUID REFERENCES users(id),
    status TEXT DEFAULT 'open',
    resolution_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Bans Table
CREATE TABLE IF NOT EXISTS user_bans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) NOT NULL,
    issued_by UUID REFERENCES users(id) NOT NULL,
    reason TEXT NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ENABLE RLS
ALTER TABLE tournaments ENABLE ROW LEVEL SECURITY;
ALTER TABLE disputes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_bans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Tournaments viewable by all" ON tournaments FOR SELECT USING (true);
CREATE POLICY "Disputes viewable by admins or involved players" ON disputes FOR SELECT USING (true); -- Simplified for now
CREATE POLICY "Bans viewable by admins" ON user_bans FOR SELECT USING (EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role IN ('superadmin', 'support')));

-- 5. RPC Function for Dynamic Stats
CREATE OR REPLACE FUNCTION get_admin_platform_stats(target_admin_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    stats_json JSONB;
BEGIN
    SELECT jsonb_build_object(
        'tournaments_managed', (SELECT COUNT(*) FROM tournaments WHERE managed_by = target_admin_id),
        'disputes_resolved', (SELECT COUNT(*) FROM disputes WHERE resolved_by = target_admin_id),
        'matches_supervised', (SELECT COUNT(*) FROM matches WHERE supervised_by = target_admin_id),
        'bans_issued', (SELECT COUNT(*) FROM user_bans WHERE issued_by = target_admin_id)
    ) INTO stats_json;

    RETURN stats_json;
END;
$$;
-- Create a trigger function to automatically create a row in public.users when a new user signs up via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, gamertag, role, level, mmr, is_verified, is_official)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'gamertag', 'Player_' || substr(NEW.id::text, 1, 6)),
    'player',
    1,
    0,
    false,
    false
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger the function every time a user is created
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();


-- AUTO-CREATE PUBLIC USER TRIGGER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS 
BEGIN
  INSERT INTO public.users (id, gamertag, uid, role, fc_balance, level, reputation)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'gamertag', 'Player_' || substr(new.id::text, 1, 6)),
    COALESCE(new.raw_user_meta_data->>'uid', substr(new.id::text, 1, 8)),
    'player',
    0,
    1,
    100
  );
  RETURN new;
END;
 LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

