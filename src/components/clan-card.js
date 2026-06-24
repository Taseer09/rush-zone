// ===================================================
// SPARK ES — Clan Card Component
// Clan display in leaderboards and listings
// ===================================================

export function renderClanCard(clan, showRank = true) {
  return `
    <div class="clan-card" data-clan-id="${clan.id}" onclick="window.location.hash='/clan/${clan.id}'">
      <div class="clan-card__logo" style="background: ${clan.bg}">
        <img src="${clan.image}" style="width:70%; height:70%; object-fit:contain;" />
      </div>
      <div class="clan-card__info">
        <div class="clan-card__name">
          ${clan.name}
          <span class="clan-card__tag">[${clan.tag}]</span>
        </div>
        <div class="clan-card__meta">
          <span>${clan.members}/${clan.maxMembers} members</span>
          <span>•</span>
          <span>${clan.winRate}% WR</span>
          ${clan.isActive ? '<span class="clan-card__wars"> Active War</span>' : ''}
        </div>
      </div>
      ${showRank ? `<div class="clan-card__rank">#${clan.rank}</div>` : ''}
    </div>
  `;
}


