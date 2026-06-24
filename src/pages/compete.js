// ===================================================
// SPARK ES — Compete Page
// Tournament hub with filters and listings
// ===================================================

import { tournaments } from '../data/mock.js';
import { renderTournamentCard } from '../components/tournament-card.js';
import { staggerChildren } from '../utils/animate.js';

export function renderCompetePage() {
  const liveTournaments = tournaments.filter(t => t.status === 'live');
  const upcomingTournaments = tournaments.filter(t => t.status === 'upcoming');

  return `
    <div class="compete-page page">
      <div class="compete-header">
        <h1 class="compete-header__title">Compete</h1>
        <p class="compete-header__subtitle">Find your next tournament and rise through the ranks</p>
      </div>

      <!-- Search -->
      <div class="compete-section">
        <div class="search-bar">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" placeholder="Search tournaments..." id="compete-search">
        </div>
      </div>

      <!-- Tabs -->
      <div class="compete-section">
        <div class="tabs" id="compete-tabs">
          <button class="tab tab--active" data-filter="all">All</button>
          <button class="tab" data-filter="ranked">Ranked</button>
          <button class="tab" data-filter="open">Open</button>
          <button class="tab" data-filter="squad">Squad</button>
          <button class="tab" data-filter="solo">Solo</button>
          <button class="tab" data-filter="duo">Duo</button>
        </div>
      </div>

      <!-- Live Tournaments -->
      ${liveTournaments.length > 0 ? `
        <div class="compete-section">
          <div class="section-header">
            <span class="section-header__title">
              Live Now
              <span class="badge badge--live" style="margin-left:8px">LIVE</span>
            </span>
          </div>
          <div class="h-scroll">
            <div class="h-scroll__inner">
              ${liveTournaments.map(t => renderTournamentCard(t, 'featured')).join('')}
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Upcoming Tournaments -->
      <div class="compete-section">
        <div class="section-header">
          <span class="section-header__title">Upcoming</span>
          <span class="section-header__action" style="color:var(--text-3)">${upcomingTournaments.length} tournaments</span>
        </div>
        <div class="compete-grid" id="tournament-list">
          ${upcomingTournaments.map(t => renderTournamentCard(t, 'compact')).join('')}
        </div>
      </div>
    </div>
  `;
}

export function initCompetePage() {
  // Tab filtering
  const tabs = document.getElementById('compete-tabs');
  if (tabs) {
    tabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.tab');
      if (!tab) return;

      tabs.querySelectorAll('.tab').forEach(t => t.classList.remove('tab--active'));
      tab.classList.add('tab--active');

      const filter = tab.dataset.filter;
      filterTournaments(filter);
    });
  }

  // Search
  const search = document.getElementById('compete-search');
  if (search) {
    search.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const cards = document.querySelectorAll('.tournament-card--compact');
      cards.forEach(card => {
        const title = card.querySelector('.tc-body__title')?.textContent.toLowerCase() || '';
        card.style.display = title.includes(query) ? '' : 'none';
      });
    });
  }

  // Stagger animate tournament cards
  const list = document.getElementById('tournament-list');
  if (list) staggerChildren(list, { delay: 60 });
}

function filterTournaments(filter) {
  const list = document.getElementById('tournament-list');
  if (!list) return;

  let filtered;
  if (filter === 'all') {
    filtered = tournaments.filter(t => t.status === 'upcoming');
  } else {
    filtered = tournaments.filter(t => t.status === 'upcoming' && t.type === filter);
  }

  list.innerHTML = filtered.map(t => renderTournamentCard(t, 'compact')).join('');
  staggerChildren(list, { delay: 60 });
}
