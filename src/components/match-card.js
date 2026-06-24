// ===================================================
// SPARK ES — Match Card Component
// Live and recent match display
// ===================================================

export function renderMatchCard(match, isLive = true) {
  const team1 = match.teams[0];
  const team2 = match.teams[1];

  return `
    <div class="match-card" onclick="window.location.hash='/live/${match.id}'">
      <div class="mc-header">
        <span class="mc-header__map">${match.map} • ${match.mode}</span>
        ${isLive ? '<span class="badge badge--live">LIVE</span>' : '<span class="badge badge--rank">Finished</span>'}
      </div>
      <div class="mc-teams">
        <div class="mc-team">
          <div class="mc-team__logo" style="background: ${team1.bg}">
            <img src="${team1.image}" style="width:70%; height:70%; object-fit:contain;" />
          </div>
          <div class="mc-team__name">${team1.tag}</div>
          <div class="mc-team__score">${team1.score}</div>
        </div>
        <div class="mc-vs">VS</div>
        <div class="mc-team">
          <div class="mc-team__logo" style="background: ${team2.bg}">
            <img src="${team2.image}" style="width:70%; height:70%; object-fit:contain;" />
          </div>
          <div class="mc-team__name">${team2.tag}</div>
          <div class="mc-team__score">${team2.score}</div>
        </div>
      </div>
      <div class="mc-footer">
        ${isLive
          ? `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
             <span>${match.timer}</span>
             <span>•</span>
             <span>${match.viewers?.toLocaleString()} watching</span>`
          : '<span>Match completed</span>'}
      </div>
    </div>
  `;
}


