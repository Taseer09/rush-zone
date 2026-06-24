// ===================================================
// SPARK ES — Tournament Card Component
// Premium cinematic tournament display
// ===================================================

import { formatFC, formatTimeLeft } from '../data/mock.js';

export function renderTournamentCard(tournament, variant = 'featured') {
  const slotsPercent = (tournament.slots.filled / tournament.slots.total) * 100;
  const isLive = tournament.status === 'live';
  const timeText = isLive ? 'LIVE NOW' : formatTimeLeft(tournament.startTime);

  if (variant === 'compact') {
    return `
      <div class="tournament-card tournament-card--compact card--interactive" data-tournament-id="${tournament.id}" onclick="window.location.hash='/tournament/${tournament.id}'">
        <div class="tc-banner" style="background: ${tournament.banner}">
          <div class="tc-banner__decor"></div>
          <div class="tc-banner__top">
            ${isLive ? '<span class="badge badge--live">LIVE</span>' : ''}
          </div>
          <div class="tc-banner__bottom">
            <div class="tc-banner__prize-label">Prize</div>
            <div class="tc-banner__prize">${formatFC(tournament.prizePool)}</div>
          </div>
        </div>
        <div class="tc-body">
          <div class="tc-body__title">${tournament.name}</div>
          <div class="tc-body__meta">
            <span class="tc-body__meta-item">${tournament.mode}</span>
            <span class="tc-body__meta-item">•</span>
            <span class="tc-body__meta-item">${tournament.map}</span>
          </div>
          <div class="tc-body__footer">
            <span class="tc-body__fee">${tournament.entryFee} FC</span>
            <span class="tc-body__timer">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              ${timeText}
            </span>
          </div>
        </div>
      </div>
    `;
  }

  // Featured (large) variant
  return `
    <div class="tournament-card tournament-card--featured card--interactive" data-tournament-id="${tournament.id}" onclick="window.location.hash='/tournament/${tournament.id}'">
      <div class="tc-banner" style="background: ${tournament.banner}">
        <div class="tc-banner__decor"></div>
        <div class="tc-banner__top">
          <span class="badge badge--mode">${tournament.mode}</span>
          ${isLive ? '<span class="badge badge--live">LIVE</span>' : `<span class="badge badge--mode">${tournament.type.toUpperCase()}</span>`}
        </div>
        <div class="tc-banner__bottom">
          <div class="tc-banner__prize-label">Prize Pool</div>
          <div class="tc-banner__prize">${formatFC(tournament.prizePool)} <span style="font-size:var(--fs-sm);font-weight:600;opacity:0.7">FC</span></div>
        </div>
      </div>
      <div class="tc-body">
        <div class="tc-body__title">${tournament.name}</div>
        <div class="tc-body__meta">
          <span class="tc-body__meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${tournament.map}
          </span>
          <span class="tc-body__meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            ${tournament.slots.filled}/${tournament.slots.total}
          </span>
        </div>
        <div class="tc-slots">
          <div class="tc-slots__bar">
            <div class="tc-slots__fill" style="width:${slotsPercent}%"></div>
          </div>
          <span>${Math.round(slotsPercent)}%</span>
        </div>
        <div class="tc-body__footer">
          <span class="tc-body__fee">Entry: ${tournament.entryFee} FC</span>
          <span class="tc-body__timer ${isLive ? 'text-accent' : ''}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${timeText}
          </span>
        </div>
      </div>
    </div>
  `;
}
