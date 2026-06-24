// ===================================================
// SPARK ES — Bottom Navigation Component
// 6-tab premium navigation bar
// ===================================================

import { navigate, isMainRoute } from '../router.js';

const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  },
  {
    id: 'compete',
    label: 'Compete',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 7 7 7 7"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5C17 4 17 7 17 7"/><path d="M4 22h16"/><path d="M10 22V8h4v14"/><path d="M8 9h8"/><path d="M7 22V14"/><path d="M17 22V14"/></svg>`,
  },
  {
    id: 'clans',
    label: 'Clans',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
  },
  {
    id: 'community',
    label: 'Community',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  },
  {
    id: 'wallet',
    label: 'Wallet',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 10h20"/><path d="M6 14h.01"/><path d="M10 14h.01"/></svg>`,
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  },
];

export function renderNavbar(activeId = 'home') {
  return `
    <nav class="bottom-nav" id="bottom-nav" role="navigation" aria-label="Main navigation">
      <div class="nav-indicator" id="nav-indicator"></div>
      ${NAV_ITEMS.map(item => `
        <button
          class="nav-item ${item.id === activeId ? 'nav-item--active' : ''}"
          data-nav="${item.id}"
          aria-label="${item.label}"
          aria-current="${item.id === activeId ? 'page' : 'false'}"
        >
          ${item.icon}
          <span class="nav-item__label">${item.label}</span>
        </button>
      `).join('')}
    </nav>
  `;
}

export function initNavbar() {
  const nav = document.getElementById('bottom-nav');
  if (!nav) return;

  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-item');
    if (!btn) return;

    const targetRoute = btn.dataset.nav;
    if (!targetRoute) return;

    // Navigate via router
    navigate(`/${targetRoute}`);
  });
}

export function updateNavbar(activeId) {
  const nav = document.getElementById('bottom-nav');
  if (!nav) return;

  let activeBtn = null;
  nav.querySelectorAll('.nav-item').forEach((item) => {
    const id = item.dataset.nav;
    if (id === activeId) {
      item.classList.add('nav-item--active');
      item.setAttribute('aria-current', 'page');
      activeBtn = item;
    } else {
      item.classList.remove('nav-item--active');
      item.setAttribute('aria-current', 'false');
    }
  });

  // Animate the sliding indicator
  const indicator = document.getElementById('nav-indicator');
  if (indicator && activeBtn) {
    // Wait for layout
    requestAnimationFrame(() => {
      const navRect = nav.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      // Calculate position relative to nav container
      const offsetLeft = btnRect.left - navRect.left;
      indicator.style.width = `${btnRect.width}px`;
      indicator.style.transform = `translateX(${offsetLeft}px)`;
    });
  }
}
