// ===================================================
// SPARK ES — Clans Page
// Clan ecosystem with leaderboards and recruitment
// ===================================================

import { player, clans } from '../data/mock.js';
import { renderClanCard } from '../components/clan-card.js';
import { staggerChildren } from '../utils/animate.js';

export function renderClansPage() {
  const myClan = player.clan ? clans.find(c => c.id === player.clan.id) : null;
  const otherClans = player.clan ? clans.filter(c => c.id !== player.clan.id) : clans;

  return `
    <div class="clans-page page" style="position: relative; height: calc(100vh - 80px); overflow: hidden;">
      
      <!-- Coming Soon Overlay -->
      <div style="position: absolute; inset: 0; top: 0; left: 0; right: 0; bottom: 0; z-index: 100; display: flex; flex-direction: column; align-items: center; justify-content: center; background: radial-gradient(circle at center, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.9) 60%, var(--bg-1) 100%); padding: var(--s5);">
        <div style="font-family: var(--font-display); font-size: 48px; line-height: 1.1; font-weight: 800; text-transform: uppercase; letter-spacing: 2px; text-align: center; background: var(--spark-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 30px rgba(255, 69, 0, 0.5));">
          Clans<br>Coming Soon
        </div>
        <p style="color: var(--text-2); text-align: center; margin-top: var(--s4); font-size: var(--fs-md); max-width: 300px; line-height: 1.5;">We are currently forging the ultimate clan warfare experience. Gather your squad and prepare for battle.</p>
      </div>

      <!-- Blurred Content (Original Page) -->
      <div style="filter: blur(10px); opacity: 0.2; pointer-events: none; user-select: none; height: 100%; overflow: hidden;">
        <div class="clans-header" style="display: flex; justify-content: space-between; align-items: center;">
        <h1 class="clans-header__title">Clans</h1>
        <button class="btn-icon" id="btn-header-create-clan" aria-label="Create Clan">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--spark)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
      </div>

      <!-- My Clan Hero Card -->
      ${myClan ? `
        <div class="my-clan-card" onclick="window.location.hash='/clan/${myClan.id}'">
          <div class="my-clan-card__glow"></div>
          <div class="my-clan-card__header">
            <div class="my-clan-card__logo" style="background:${myClan.bg}">
              <img src="${myClan.image}" style="width:70%; height:70%; object-fit:contain;" />
            </div>
            <div>
              <div class="my-clan-card__name">${myClan.name}</div>
              <div class="my-clan-card__tag">[${myClan.tag}] • ${myClan.members} members</div>
            </div>
          </div>
          <div class="stats-grid stats-grid--3">
            <div class="stat-item">
              <div class="stat-item__value">#${myClan.rank}</div>
              <div class="stat-item__label">Rank</div>
            </div>
            <div class="stat-item">
              <div class="stat-item__value">${myClan.winRate}%</div>
              <div class="stat-item__label">Win Rate</div>
            </div>
            <div class="stat-item">
              <div class="stat-item__value">${myClan.wars.won}</div>
              <div class="stat-item__label">Wars Won</div>
            </div>
          </div>
          <div style="display:flex;gap:var(--s2);margin-top:var(--s4)">
            <button class="btn btn--primary btn--sm" style="flex:1" onclick="event.stopPropagation()">Start Clan War</button>
            <button class="btn btn--secondary btn--sm" style="flex:1" onclick="event.stopPropagation()">Invite Members</button>
          </div>
        </div>
      ` : `
        <div style="padding:0 var(--s5);margin-bottom:var(--s6)">
          <div class="card card--premium" style="padding:var(--s8);text-align:center">
            <div style="font-size:48px;margin-bottom:var(--s4)">️</div>
            <h3 style="margin-bottom:var(--s2)">Join a Clan</h3>
            <p style="color:var(--text-3);font-size:var(--fs-sm);margin-bottom:var(--s5)">Join a clan or create your own to compete in clan wars and climb the leaderboard</p>
            <button class="btn btn--primary" id="btn-goto-create-clan">Create Clan</button>
          </div>
        </div>
      `}

      <!-- Clan Wars -->
      <div class="clans-section">
        <div class="section-header">
          <span class="section-header__title">Active Clan Wars</span>
          <span class="badge badge--live">2 Active</span>
        </div>
        <div style="padding:0 var(--s5)">
          <div class="card" style="padding:var(--s4);margin-bottom:var(--s3)">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--s3)">
              <div style="display:flex;align-items:center;gap:var(--s2)">
                <div style="width:32px;height:32px;border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;background:${clans[0].bg};font-size:14px"><img src="${clans[0].image}" style="width:70%; height:70%; object-fit:contain;" /></div>
                <span style="font-weight:700;font-size:var(--fs-sm)">${clans[0].tag}</span>
              </div>
              <span style="font-size:var(--fs-xs);font-weight:800;color:var(--text-3)">VS</span>
              <div style="display:flex;align-items:center;gap:var(--s2)">
                <span style="font-weight:700;font-size:var(--fs-sm)">${clans[1].tag}</span>
                <div style="width:32px;height:32px;border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;background:${clans[1].bg};font-size:14px"><img src="${clans[1].image}" style="width:70%; height:70%; object-fit:contain;" /></div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:var(--s2)">
              <div style="flex:1;height:6px;border-radius:3px;background:var(--bg-inset);overflow:hidden">
                <div style="width:62%;height:100%;border-radius:3px;background:var(--spark-gradient)"></div>
              </div>
              <span style="font-size:var(--fs-xs);font-weight:600;color:var(--text-3)">62-38</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Clan Leaderboard -->
      <div class="clans-section">
        <div class="section-header">
          <span class="section-header__title">Leaderboard</span>
          <span class="section-header__action" style="color:var(--text-3)">Top Clans</span>
        </div>
        <div class="clans-list" id="clan-leaderboard">
          ${clans.map(c => renderClanCard(c)).join('')}
        </div>
      </div>

      <!-- Recruitment -->
      <div class="clans-section">
        <div class="section-header">
          <span class="section-header__title">Recruiting</span>
          <span class="section-header__action">Browse</span>
        </div>
        <div style="padding:0 var(--s5)">
          ${clans.filter(c => c.members < c.maxMembers).slice(0, 3).map(c => `
            <div class="card" style="padding:var(--s4);margin-bottom:var(--s3)">
              <div style="display:flex;align-items:center;gap:var(--s3)">
                <div style="width:40px;height:40px;border-radius:var(--r-sm);display:flex;align-items:center;justify-content:center;background:${c.bg};font-size:18px"><img src="${c.image}" style="width:70%; height:70%; object-fit:contain;" /></div>
                <div style="flex:1">
                  <div style="font-weight:700;font-size:var(--fs-md)">${c.name}</div>
                  <div style="font-size:var(--fs-xs);color:var(--text-3)">${c.maxMembers - c.members} slots open • ${c.winRate}% WR</div>
                </div>
                <button class="btn btn--secondary btn--sm btn-apply-clan" data-id="${c.id}">Apply</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
        </div>
      </div>
      </div> <!-- End Blurred Content -->
    </div>
  `;
}

export function initClansPage() {
  const leaderboard = document.getElementById('clan-leaderboard');
  if (leaderboard) {
    staggerChildren(leaderboard, { delay: 80 });
  }

  // Create Clan (Fallback button)
  const btnCreate = document.getElementById('btn-goto-create-clan');
  if (btnCreate) {
    btnCreate.addEventListener('click', () => {
      window.location.hash = '/create-clan';
    });
  }

  // Create Clan (Header button)
  const btnHeaderCreate = document.getElementById('btn-header-create-clan');
  if (btnHeaderCreate) {
    btnHeaderCreate.addEventListener('click', () => {
      window.location.hash = '/create-clan';
    });
  }

  // Join Clan
  const applyBtns = document.querySelectorAll('.btn-apply-clan');
  applyBtns.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const id = e.currentTarget.getAttribute('data-id');
      const { joinClan } = await import('../data/mock.js');
      joinClan(parseInt(id, 10));
      alert('You have joined the clan!');
      window.location.reload();
    });
  });
}



