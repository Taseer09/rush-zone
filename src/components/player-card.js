// ===================================================
// SPARK ES — Player Card Component
// Gamer identity card for home & profile
// ===================================================

export function renderPlayerCard(playerData) {
  const rank = playerData.rank;

  return `
    <div class="player-card" style="margin: 0 var(--s5)">
      <div class="player-card__top">
        <div class="avatar avatar--lg" style="background: ${rank.bg}">
          ${playerData.avatar_url ? `<img src="${playerData.avatar_url}" style="width: 100%; height: 100%; object-fit: cover;" />` : playerData.gamertag.charAt(0)}
        </div>
        <div class="player-card__info">
          <div class="player-card__name">${playerData.gamertag}</div>
          <div class="player-card__uid">${playerData.uid}</div>
          <div class="player-card__badges">
            <span class="badge badge--accent">${rank.emblem} ${rank.name} ${rank.tier}</span>
          </div>
        </div>
      </div>
      <div class="player-card__stats">
        <div class="player-card__stat">
          <div class="player-card__stat-val">${playerData.mmr}</div>
          <div class="player-card__stat-label">MMR</div>
        </div>
        <div class="player-card__stat">
          <div class="player-card__stat-val" style="color: var(--spark);">${(playerData.stats.earnings / 1000).toFixed(1)}k</div>
          <div class="player-card__stat-label">Earnings</div>
        </div>
        <div class="player-card__stat">
          <div class="player-card__stat-val">${playerData.stats.winRate}%</div>
          <div class="player-card__stat-label">Win Rate</div>
        </div>
        <div class="player-card__stat">
          <div class="player-card__stat-val">${playerData.stats.matches}</div>
          <div class="player-card__stat-label">Matches</div>
        </div>
      </div>
      
      <!-- Rank Progress Bar -->
      <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border-s);">
        <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 8px;">
          <span style="color: var(--text-2); font-weight: 600;">MMR Progress</span>
          <span style="color: var(--text-3);"><span style="color: var(--spark);">${playerData.mmr}</span> / ${(Math.floor(playerData.mmr/500)+1)*500} to Next Rank</span>
        </div>
        <div class="rank-progress">
          <div class="rank-progress__fill" style="width: 0%;" data-progress="${(playerData.mmr % 500) / 500 * 100}"></div>
        </div>
      </div>
    </div>
  `;
}

// Ensure you call this function after the component mounts to trigger the animation
export function initPlayerCardAnimation() {
  setTimeout(() => {
    document.querySelectorAll('.rank-progress__fill').forEach(bar => {
      bar.style.width = bar.getAttribute('data-progress') + '%';
    });
  }, 100);
}



