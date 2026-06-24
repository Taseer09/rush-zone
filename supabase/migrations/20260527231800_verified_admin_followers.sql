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
