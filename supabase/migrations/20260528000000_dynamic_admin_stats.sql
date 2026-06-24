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
