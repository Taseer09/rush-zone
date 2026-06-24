// ===================================================
// Rush Zone — App Bootstrap
// Main entry point for the Rush Zone platform
//  Spinners Technologies
// ===================================================

import './style.css';

// Import components
import { renderSplash, initSplash } from './components/splash.js';
import { renderNavbar, initNavbar, updateNavbar } from './components/navbar.js';
import { initAmbientEffects } from './components/ambient-effects.js';

// Import pages
import { renderHomePage, initHomePage } from './pages/home.js';
import { renderCompetePage, initCompetePage } from './pages/compete.js';
import { renderChallengePage, initChallengePage } from './pages/challenge.js';
import { renderClansPage, initClansPage } from './pages/clans.js';
import { renderCommunityPage, initCommunityPage } from './pages/community.js';
import { renderWalletPage, initWalletPage } from './pages/wallet.js';
import { renderProfilePage, initProfilePage } from './pages/profile.js';
import { renderTournamentDetail, initTournamentDetail } from './pages/tournament-detail.js';
import { renderClanDetail, initClanDetail } from './pages/clan-detail.js';
import { renderLiveMatch, initLiveMatch } from './pages/live-match.js';
import { renderEditProfilePage, initEditProfilePage } from './pages/edit-profile.js';
import { renderCreateClanPage, initCreateClanPage } from './pages/create-clan.js';
import { renderEditClanPage, initEditClanPage } from './pages/edit-clan.js';
import { renderAuthPage, initAuthPage } from './pages/auth.js';
import { renderMatchChat, initMatchChat } from './pages/match-chat.js';
import { renderSupportChat, initSupportChat } from './pages/support-chat.js';
import { renderAdminProfile, initAdminProfile } from './pages/admin-profile.js';

// Import router
import { initRouter, isMainRoute } from './router.js';

// Capacitor Plugins
import { App } from '@capacitor/app';

// ---- Theme Setup ----
function initTheme() {
  const saved = localStorage.getItem('spark-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }
}

// ---- App Shell ----
function renderAppShell() {
  const app = document.getElementById('app');
  app.innerHTML = `
    ${renderSplash()}
    <div class="page-container" id="page-container"></div>
    ${renderNavbar('home')}
  `;
}

// ---- Route Definitions ----
const routes = {
  home:       { render: renderHomePage,         init: initHomePage },
  compete:    { render: renderCompetePage,       init: initCompetePage },
  challenge:  { render: renderChallengePage,     init: initChallengePage },
  clans:      { render: renderClansPage,         init: initClansPage },
  community:  { render: renderCommunityPage,     init: initCommunityPage },
  wallet:     { render: renderWalletPage,        init: initWalletPage },
  profile:    { render: renderProfilePage,       init: initProfilePage },
  tournament: { render: renderTournamentDetail,  init: initTournamentDetail },
  clan:       { render: renderClanDetail,        init: initClanDetail },
  live:       { render: renderLiveMatch,         init: initLiveMatch },
  'edit-profile': { render: renderEditProfilePage, init: initEditProfilePage },
  'create-clan':  { render: renderCreateClanPage,  init: initCreateClanPage },
  'edit-clan':    { render: renderEditClanPage,    init: initEditClanPage },
  'login':        { render: renderAuthPage,        init: initAuthPage },
  'match-chat':     { render: renderMatchChat,       init: initMatchChat },
  'support-chat':   { render: renderSupportChat,     init: initSupportChat },
  'admin-profile':  { render: renderAdminProfile,    init: initAdminProfile },
};

// ---- Navigation Handler ----
function handleNavigation(route) {
  // Update navbar active state for main routes
  if (isMainRoute(route)) {
    updateNavbar(route);
    // Show navbar
    const nav = document.getElementById('bottom-nav');
    if (nav) nav.style.display = '';
  } else {
    // Hide navbar for sub-pages
    const nav = document.getElementById('bottom-nav');
    if (nav) nav.style.display = 'none';
  }

  // Scroll to top
  const container = document.getElementById('page-container');
  if (container) container.scrollTop = 0;
}

// ---- Boot ----
async function boot() {
  // Init theme
  initTheme();

  // Initialize player balance from storage
  let savedBalance = localStorage.getItem('spark_player_balance');
  if (savedBalance === null) {
    localStorage.setItem('spark_player_balance', '14500');
    window.sparkPlayerBalance = 14500;
  } else {
    window.sparkPlayerBalance = parseInt(savedBalance);
  }

  // Bind mock player FC data to sync
  import('./data/mock.js').then(({ player }) => {
    player.fc = window.sparkPlayerBalance;
    player.fc_balance = window.sparkPlayerBalance;
    
    // Bind global update helper
    window.updateSparkBalance = (newBalance) => {
      window.sparkPlayerBalance = newBalance;
      localStorage.setItem('spark_player_balance', newBalance.toString());
      player.fc = newBalance;
      player.fc_balance = newBalance;
      
      // Update wallet visual text if present
      const balanceEl = document.querySelector('.fc-card__balance-amount');
      if (balanceEl) balanceEl.innerText = newBalance.toString();
    };
  });

  // Global Local Sync WebSocket Setup
  const connectSyncSocket = () => {
    const ws = new WebSocket('ws://localhost:8080');
    window.sparkSyncSocket = ws;

    ws.onopen = () => {
      console.log('Rush Zone App connected to local sync server.');
    };

    ws.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        if (payload.type === 'TOURNAMENT_KICK') {
          const registered = JSON.parse(localStorage.getItem('spark_registered_tournaments') || '{}');
          if (registered[payload.tournamentId]) {
            // Kick matches this player! Refund FC
            delete registered[payload.tournamentId];
            localStorage.setItem('spark_registered_tournaments', JSON.stringify(registered));

            // Refund balance
            const currentBalance = window.sparkPlayerBalance !== undefined ? window.sparkPlayerBalance : 14500;
            const newBalance = currentBalance + payload.refundAmount;
            if (window.updateSparkBalance) {
              window.updateSparkBalance(newBalance);
            }

            // Notify player
            import('./components/toast.js').then(({ showToast }) => {
              showToast("Roster Update", `Admin has kicked you from the tournament. Entry fee of ${payload.refundAmount} FC refunded.`, "warning");
            });

            // Update in-memory tournament slots/roster
            import('./data/mock.js').then(({ tournaments, saveTournamentsToStorage }) => {
              const tourney = tournaments.find(t => t.id === payload.tournamentId);
              if (tourney) {
                tourney.roster = (tourney.roster || []).filter(p => p.id !== payload.teamId);
                tourney.slots.filled = tourney.roster.length;
                saveTournamentsToStorage();
              }
              window.dispatchEvent(new Event('hashchange'));
            });
          } else {
            // Someone else got kicked, update the slots/roster locally anyway
            import('./data/mock.js').then(({ tournaments, saveTournamentsToStorage }) => {
              const tourney = tournaments.find(t => t.id === payload.tournamentId);
              if (tourney) {
                tourney.roster = (tourney.roster || []).filter(p => p.id !== payload.teamId);
                tourney.slots.filled = tourney.roster.length;
                saveTournamentsToStorage();
              }
              window.dispatchEvent(new Event('hashchange'));
            });
          }
        } else if (payload.type === 'TOURNAMENT_CREATE') {
          import('./data/mock.js').then(({ tournaments, saveTournamentsToStorage }) => {
            const exists = tournaments.some(t => t.id === payload.tournament.id);
            if (!exists) {
              tournaments.unshift(payload.tournament);
              saveTournamentsToStorage();
              window.dispatchEvent(new Event('hashchange'));
            }
          });
        } else if (payload.type === 'TOURNAMENT_UPDATE') {
          import('./data/mock.js').then(({ tournaments, saveTournamentsToStorage }) => {
            const idx = tournaments.findIndex(t => t.id === payload.tournamentId);
            if (idx !== -1) {
              tournaments[idx] = {
                ...tournaments[idx],
                ...payload.tournament
              };
              saveTournamentsToStorage();
              window.dispatchEvent(new Event('hashchange'));
            }
          });
        } else if (payload.type === 'TOURNAMENT_STATUS_CHANGE') {
          import('./data/mock.js').then(({ tournaments, saveTournamentsToStorage }) => {
            const idx = tournaments.findIndex(t => t.id === payload.tournamentId);
            if (idx !== -1) {
              tournaments[idx].status = payload.status;
              saveTournamentsToStorage();
              window.dispatchEvent(new Event('hashchange'));
            }
          });
        } else if (payload.type === 'TOURNAMENT_REGISTER') {
          import('./data/mock.js').then(({ tournaments, saveTournamentsToStorage }) => {
            const tourney = tournaments.find(t => t.id === payload.tournamentId);
            if (tourney) {
              tourney.roster = tourney.roster || [];
              const exists = tourney.roster.some(team => team.id === payload.team.id);
              if (!exists) {
                tourney.roster.push(payload.team);
                tourney.slots.filled = tourney.roster.length;
                saveTournamentsToStorage();
                window.dispatchEvent(new Event('hashchange'));
              }
            }
          });
        }
      } catch (err) {
        console.error('Failed to parse incoming WebSocket sync packet:', err);
      }
    };

    ws.onclose = () => {
      console.log('Sync socket disconnected. Retrying in 3s...');
      setTimeout(connectSyncSocket, 3000);
    };
  };

  connectSyncSocket();

  // Render app shell
  renderAppShell();
  
  // Init ambient particle background (must be after app shell is rendered)
  initAmbientEffects();

  // Init navbar click handlers
  initNavbar();

  // Init router
  const pageContainer = document.getElementById('page-container');
  initRouter(routes, pageContainer, handleNavigation);

  // Auth Check
  const isLoggedIn = localStorage.getItem('spark_logged_in') === 'true';
  const hash = window.location.hash.replace('#/', '');
  const requestedRoute = hash.split('/')[0] || 'home';

  if (!isLoggedIn && requestedRoute !== 'login') {
    window.location.hash = '/login';
  } else if (isLoggedIn && requestedRoute === 'login') {
    window.location.hash = '/home';
  } else if (!window.location.hash || window.location.hash === '#') {
    window.location.hash = '/home';
  }

  // Run splash sequence
  await initSplash();

  // Setup Back Button Handler for Mobile
  App.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack) {
      window.history.back();
    } else {
      App.exitApp();
    }
  });

  // Global Ripple Effect for all buttons and nav items
  document.addEventListener('click', (e) => {
    const target = e.target.closest('.btn, .nav-item, button');
    if (!target) return;
    
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    
    // Calculate click position relative to target
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    
    target.classList.add('ripple-container');
    target.appendChild(ripple);
    
    ripple.addEventListener('animationend', () => {
      ripple.remove();
      // Only remove the container class if there are no more active ripples
      if (target.querySelectorAll('.ripple').length === 0) {
        target.classList.remove('ripple-container');
      }
    });
  });
}

// ---- Launch ----
boot();
