// ===================================================
// SPARK ES — Clan Detail Page
// Full clan profile with roster and stats
// ===================================================

import { clans, player } from '../data/mock.js';
import { staggerChildren } from '../utils/animate.js';

export function renderClanDetail(id) {
  const clan = clans.find(c => c.id === id || c.id === String(id)) || clans[0];
  const isMember = player.clan && player.clan.id === clan.id;
  const isLeader = clan.roster && clan.roster.find(m => m.name === player.gamertag)?.role === 'Leader';

  return `
    <div class="cd-page page">
      <!-- Back button -->
      <button class="td-back" onclick="window.location.hash='/clans'">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      </button>

      <!-- Banner -->
      <div class="cd-banner" style="background:${clan.bg}">
        <div class="cd-banner__content">
          <div class="cd-banner__logo" style="background:rgba(0,0,0,0.2)">
            <img src="${clan.image}" style="width:70%; height:70%; object-fit:contain;" />
          </div>
          <div>
            <div class="cd-banner__name">${clan.name}</div>
            <div class="cd-banner__tag">[${clan.tag}] • Rank #${clan.rank}</div>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div style="padding:var(--s5)">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-item__value">#${clan.rank}</div>
            <div class="stat-item__label">Rank</div>
          </div>
          <div class="stat-item">
            <div class="stat-item__value">${clan.members}</div>
            <div class="stat-item__label">Members</div>
          </div>
          <div class="stat-item">
            <div class="stat-item__value">${clan.winRate}%</div>
            <div class="stat-item__label">Win Rate</div>
          </div>
          <div class="stat-item">
            <div class="stat-item__value">${clan.wars.won}</div>
            <div class="stat-item__label">Wars Won</div>
          </div>
        </div>
      </div>

      <!-- Description -->
      <div class="cd-section">
        <div class="card card--inset" style="padding:var(--s4)">
          <p style="font-size:var(--fs-md);color:var(--text-2);line-height:1.5">${clan.description || 'No description set.'}</p>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="cd-section">
        <div style="display:flex;gap:var(--s3)">
          ${isMember ? `
            <button class="btn btn--primary btn--full">Start Clan War</button>
            <button class="btn btn--secondary" style="flex-shrink:0">Invite</button>
            ${isLeader ? `<button class="btn btn--secondary" style="flex-shrink:0" onclick="window.location.hash='/edit-clan/${clan.id}'">Edit</button>` : ''}
          ` : `
            <button class="btn btn--primary btn--full">Request to Join</button>
          `}
        </div>
      </div>

      <!-- Members -->
      ${clan.roster ? `
        <div class="cd-section">
          <div class="cd-section__title">Members (${clan.roster.length})</div>
          <div class="cd-members-list" id="members-list">
            ${clan.roster.map(member => `
              <div class="member-item">
                <div class="avatar" style="background:${member.rank.bg}">
                  ${member.name.charAt(0)}
                </div>
                <div class="member-item__info">
                  <div class="member-item__name">${member.name}</div>
                  <div class="member-item__role ${member.role === 'Leader' ? 'member-item__role--leader' : ''}">
                    ${member.role} • ${member.rank.emblem} ${member.rank.name}
                  </div>
                </div>
                <div style="text-align:right">
                  <div style="font-size:var(--fs-sm);font-weight:700;color:var(--text)">${member.kills.toLocaleString()}</div>
                  <div style="font-size:var(--fs-2xs);color:var(--text-3)">kills</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Clan Wars History -->
      <div class="cd-section">
        <div class="cd-section__title">War History</div>
        <div style="display:flex;flex-direction:column;gap:var(--s2)">
          ${clans.filter(c => c.id !== clan.id).slice(0, 4).map((opponent, i) => `
            <div class="card" style="padding:var(--s3) var(--s4);display:flex;align-items:center;gap:var(--s3)">
              <div style="font-size:16px">${i < 2 ? '' : ''}</div>
              <div style="flex:1">
                <div style="font-weight:600;font-size:var(--fs-sm)">vs ${opponent.name}</div>
                <div style="font-size:var(--fs-2xs);color:var(--text-3)">${i + 1}d ago • Clan War</div>
              </div>
              <span class="badge ${i < 2 ? 'badge--success' : 'badge--live'}">${i < 2 ? 'WON' : 'LOST'}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

export function initClanDetail() {
  const membersList = document.getElementById('members-list');
  if (membersList) {
    staggerChildren(membersList, { delay: 60 });
  }
}


