// ===================================================
// SPARK ES — Quick Actions Component
// Premium interactive action grid
// ===================================================

import { navigate } from '../router.js';

const ACTIONS = [
  {
    id: 'challenge',
    label: '1v1\nChallenge',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline><line x1="13" y1="19" x2="19" y2="13"></line><line x1="16" y1="16" x2="20" y2="20"></line><line x1="19" y1="21" x2="21" y2="19"></line></svg>',
    colorClass: 'quick-action__icon--orange',
    route: '/challenge',
  },
  {
    id: 'tournament',
    label: 'Join\nTournament',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 7 7 7 7"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5C17 4 17 7 17 7"></path><path d="M4 22h16"></path><path d="M10 22V8h4v14"></path><path d="M8 9h8"></path><path d="M7 22V14"></path><path d="M17 22V14"></path></svg>',
    colorClass: 'quick-action__icon--blue',
    route: '/compete',
  },
  {
    id: 'clanwar',
    label: 'Clan\nWar',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>',
    colorClass: 'quick-action__icon--purple',
    route: '/clans',
  },
  {
    id: 'community',
    label: 'Community\nFeed',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',
    colorClass: 'quick-action__icon--green',
    route: '/community',
  },
];

export function renderQuickActions() {
  return `
    <div class="quick-actions">
      ${ACTIONS.map(action => `
        <button class="quick-action" data-action-id="${action.id}" onclick="window.location.hash='${action.route}'">
          <div class="quick-action__icon ${action.colorClass}">
            ${action.icon}
          </div>
          <span class="quick-action__label">${action.label}</span>
        </button>
      `).join('')}
    </div>
  `;
}
