// ===================================================
// SPARK ES - Mock Data Store
// Provides local prototype data for UI rendering
// ===================================================

export function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function formatFC(num) {
  return num >= 1000 ? (num / 1000).toFixed(1) + 'k' : num.toString();
}

export function getTimeAgo(date) {
  const seconds = Math.floor((new Date() - date) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + 'y ago';
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + 'm ago';
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + 'd ago';
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + 'h ago';
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + ' min ago';
  return 'Just now';
}

const defaultPlayer = {
  id: 'usr_1',
  gamertag: 'PHANTOM',
  uid: '28471930',
  fc_balance: 14500,
  mmr: 2150,
  reputation: 98,
  level: 42,
  is_verified: true,
  role: 'player',
  rank: {
    name: 'Diamond',
    tier: 'II',
    emblem: '💎',
    bg: 'linear-gradient(135deg, #00C6FF, #0072FF)'
  },
  stats: {
    kills: 4892,
    kd: 3.42,
    winRate: 68,
    matches: 1250,
    earnings: 45000
  },
  clan: {
    id: 'c1',
    name: 'Shadow Syndicate',
    tag: 'SHDW',
    image: 'https://api.dicebear.com/7.x/bottts/svg?seed=SHDW&backgroundColor=transparent',
    bg: 'linear-gradient(135deg, #1A1A1D, #FF6B2C)'
  },
  achievements: [
    { name: 'First Blood', icon: '🩸', date: '2023-01-10' },
    { name: 'Tournament Winner', icon: '🏆', date: '2023-04-15' }
  ],
  matchHistory: [
    { id: 'm1', result: 'win', type: '1v1 Clash', fc: '+500', date: 'Today' },
    { id: 'm2', result: 'loss', type: 'Tournament', fc: '-100', date: 'Yesterday' }
  ]
};

// Initialize from local stora
<truncated 4721 bytes>