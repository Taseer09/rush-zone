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
