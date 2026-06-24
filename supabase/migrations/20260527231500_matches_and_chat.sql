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
