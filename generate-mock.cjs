const fs = require('fs');

const data = `// ===================================================
// SPARK ES - Mock Data Store
// Provides local prototype data for UI rendering
// ===================================================

export function formatNumber(num) {
  if (num === undefined || num === null) return '0';
  return num.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, ",");
}

export function formatFC(num) {
  if (!num) return '0';
  return num >= 1000 ? (num / 1000).toFixed(1) + 'k' : num.toString();
}

export function getTimeAgo(timestamp) {
  if (!timestamp) return 'Just now';
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return \`\${minutes}m ago\`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return \`\${hours}h ago\`;
  const days = Math.floor(hours / 24);
  return \`\${days}d ago\`;
}

export function formatTimeLeft(dateStr) { 
  return "2h 30m"; 
}

export function getTypeIcon(type) { 
  return "🏆"; 
}

const ranks = {
  apex: { name: 'Apex', tier: 'I', emblem: '👑', bg: 'linear-gradient(135deg, #FF6B2C, #FFD700)' },
  diamond: { name: 'Diamond', tier: 'II', emblem: '💎', bg: 'linear-gradient(135deg, #00C6FF, #0072FF)' },
  platinum: { name: 'Platinum', tier: 'III', emblem: '⚔️', bg: 'linear-gradient(135deg, #E2E2E2, #999999)' },
  gold: { name: 'Gold', tier: 'I', emblem: '🛡️', bg: 'linear-gradient(135deg, #FFD700, #DAA520)' }
};

export const officialAdmin = {
  id: 'SPARK-ADMIN-001',
  gamertag: 'TASEER',
  uid: '99999999',
  follower_count: 14782,
  following_count: 12,
  level: 99,
  is_verified: true,
  role: 'admin',
  title: 'Founder & CEO',
  bio: 'Creator of SPARK Esports. Overseeing global operations and maintaining the competitive ecosystem.',
  rank: ranks.apex,
  stats: { tournaments_managed: 347, disputes_resolved: 1289, matches_supervised: 4621, bans_issued: 86 }
};

export const legendAdmin = {
  id: 'SPARK-ADMIN-002',
  gamertag: 'LEGEND07',
  uid: '99999998',
  follower_count: 10450,
  following_count: 5,
  level: 95,
  is_verified: true,
  role: 'admin',
  title: 'Co-Founder',
  bio: 'Co-Founder of SPARK Esports. Dedicated to ensuring fair play and growing the community.',
  rank: ranks.apex,
  stats: { tournaments_managed: 120, disputes_resolved: 450, matches_supervised: 1800, bans_issued: 30 }
};

export const player = {
  id: 'usr_1',
  gamertag: 'PHANTOM',
  uid: '28471930',
  fc_balance: 14500,
  mmr: 2150,
  reputation: 98,
  level: 42,
  is_verified: true,
  role: 'player',
  rank: ranks.diamond,
  stats: { kills: 4892, kd: 3.42, winRate: 68, matches: 1250, earnings: 45000 },
  clan: { id: 'c1', name: 'Shadow Syndicate', tag: 'SHDW', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=SHDW&backgroundColor=transparent', bg: 'linear-gradient(135deg, #1A1A1D, #FF6B2C)' },
  achievements: [
    { name: 'First Blood', icon: '🩸', date: '2023-01-10' },
    { name: 'Tournament Winner', icon: '🏆', date: '2023-04-15' },
    { name: 'Sharpshooter', icon: '🎯', date: '2023-05-20' },
    { name: 'Untouchable', icon: '🛡️', date: '2023-06-11' }
  ],
  matchHistory: [
    { id: 'm1', result: 'win', type: '1v1 Clash', fc: '+500', date: 'Today', score: '2-1', opponent: 'Neon Ninjas' },
    { id: 'm2', result: 'loss', type: 'Tournament', fc: '-100', date: 'Yesterday', score: '0-2', opponent: 'Cyber Wolves' },
    { id: 'm3', result: 'win', type: 'Clan War', fc: '+1200', date: '3 days ago', score: '3-0', opponent: 'Death Bringers' },
    { id: 'm4', result: 'win', type: '1v1 Clash', fc: '+500', date: '4 days ago', score: '2-0', opponent: 'Sniper Elite' }
  ]
};

export const tournaments = [
  { id: 't1', name: 'Summer Championship', map: 'Bermuda', mode: 'Battle Royale', type: 'Squad', entryFee: 500, prizePool: 50000, slots: { filled: 64, total: 64 }, startTime: new Date().toISOString(), status: 'live', banner: 'linear-gradient(135deg, #FF6B2C, #FFD700)' },
  { id: 't2', name: 'Weekend Brawl', map: 'Purgatory', mode: 'Clash Squad', type: 'Duo', entryFee: 100, prizePool: 10000, slots: { filled: 12, total: 32 }, startTime: new Date(Date.now() + 86400000).toISOString(), status: 'upcoming', banner: 'linear-gradient(135deg, #00C6FF, #0072FF)' },
  { id: 't3', name: 'Sniper Showdown', map: 'Kalahari', mode: 'Deathmatch', type: 'Solo', entryFee: 50, prizePool: 5000, slots: { filled: 48, total: 100 }, startTime: new Date(Date.now() + 172800000).toISOString(), status: 'upcoming', banner: 'linear-gradient(135deg, #8A2BE2, #4B0082)' },
  { id: 't4', name: 'Pro League Qualifiers', map: 'Bermuda', mode: 'Battle Royale', type: 'Squad', entryFee: 1000, prizePool: 250000, slots: { filled: 16, total: 24 }, startTime: new Date(Date.now() + 432000000).toISOString(), status: 'upcoming', banner: 'linear-gradient(135deg, #E2E2E2, #999999)' }
];

export const clans = [
  { id: 'c1', name: 'Shadow Syndicate', tag: 'SHDW', leader: 'PHANTOM', members: 45, maxMembers: 50, trophies: 12500, requirement: 'Diamond+', description: 'Elite competitive clan.', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=SHDW&backgroundColor=transparent', bg: 'linear-gradient(135deg, #1A1A1D, #FF6B2C)', winRate: 68, wars: { won: 45, total: 60 }, rank: 1 },
  { id: 'c2', name: 'Neon Ninjas', tag: 'NEON', leader: 'RYUJIN', members: 32, maxMembers: 50, trophies: 9500, requirement: 'Platinum+', description: 'Fast-paced aggressive squad.', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=NEON&backgroundColor=transparent', bg: 'linear-gradient(135deg, #00C6FF, #0072FF)', winRate: 62, wars: { won: 30, total: 50 }, rank: 4 },
  { id: 'c3', name: 'Cyber Wolves', tag: 'WOLF', leader: 'ALPHA', members: 50, maxMembers: 50, trophies: 11200, requirement: 'Diamond+', description: 'Unstoppable pack.', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=WOLF&backgroundColor=transparent', bg: 'linear-gradient(135deg, #8A2BE2, #4B0082)', winRate: 65, wars: { won: 40, total: 55 }, rank: 2 },
  { id: 'c4', name: 'Death Bringers', tag: 'DTH', leader: 'REAPER', members: 48, maxMembers: 50, trophies: 10800, requirement: 'Gold+', description: 'Fear the reaper.', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=DTH&backgroundColor=transparent', bg: 'linear-gradient(135deg, #DC143C, #8B0000)', winRate: 59, wars: { won: 35, total: 60 }, rank: 3 }
];

export const liveMatch = {
  id: 'm1', map: 'Purgatory', mode: 'Squad Clash', timer: '14:23', viewers: 1450,
  teams: [
    { tag: 'SHDW', score: 2, bg: clans[0].bg, image: clans[0].image },
    { tag: 'NEON', score: 1, bg: clans[1].bg, image: clans[1].image }
  ]
};

export const posts = [
  {
    id: 'p1', type: 'match', timestamp: Date.now() - 3600000, content: 'Insane clutch in the final circle!', likes: 450, comments: 82, shares: 15,
    author: { name: 'PHANTOM', emoji: '👤', is_official: false, clan: 'SHDW', rank: ranks.diamond },
    matchResult: { mode: 'Battle Royale', placement: 1, kills: 14, damage: 4520 }
  },
  {
    id: 'p2', type: 'announcement', timestamp: Date.now() - 7200000, content: 'Season 4 is officially live! Huge prize pools waiting for the top contenders.', likes: 1240, comments: 340, shares: 89,
    author: { name: 'TASEER', emoji: '👑', is_official: true, clan: 'ADMIN', rank: ranks.apex }
  },
  {
    id: 'p3', type: 'recruitment', timestamp: Date.now() - 14400000, content: 'Neon Ninjas are looking for 2 Platinum+ players for the upcoming qualifiers.', likes: 120, comments: 45, shares: 8,
    author: { name: 'RYUJIN', emoji: '🥷', is_official: false, clan: 'NEON', rank: ranks.platinum }
  },
  {
    id: 'p4', type: 'achievement', timestamp: Date.now() - 86400000, content: 'Just reached Diamond II! The grind never stops.', likes: 320, comments: 24, shares: 2,
    author: { name: 'GHOST', emoji: '👻', is_official: false, clan: 'WOLF', rank: ranks.diamond }
  },
  {
    id: 'p5', type: 'announcement', timestamp: Date.now() - 172800000, content: 'Zero tolerance for toxicity. 45 accounts have been banned today.', likes: 2500, comments: 420, shares: 150,
    author: { name: 'LEGEND07', emoji: '👑', is_official: true, clan: 'ADMIN', rank: ranks.apex }
  }
];

export const wallet = {
  fc: 14500,
  history: [
    { id: 'tx1', type: 'Tournament Win', amount: 5000, date: 'Today', status: 'completed' },
    { id: 'tx2', type: 'Match Entry', amount: -50, date: 'Yesterday', status: 'completed' },
    { id: 'tx3', type: 'Deposit', amount: 10000, date: 'Oct 01, 2023', status: 'completed' },
    { id: 'tx4', type: 'Withdrawal', amount: -2000, date: 'Sep 25, 2023', status: 'completed' },
    { id: 'tx5', type: 'Match Win', amount: 100, date: 'Sep 20, 2023', status: 'completed' }
  ]
};

export function updatePlayer(updates) { Object.assign(player, updates); }
export function createClan(clanData) { clans.push(clanData); }
export function updateClan(id, updates) { 
  const c = clans.find(x => x.id === id); 
  if (c) Object.assign(c, updates); 
}
\`;

fs.writeFileSync('src/data/mock.js', data);
console.log('Successfully generated rich mock data!');
