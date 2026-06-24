// ===================================================
// SPARK ES — Live Match Page
// Professional esports broadcast overlay
// ===================================================

import { liveMatch } from '../data/mock.js';

export function renderLiveMatch() {
  const match = liveMatch;
  const team1 = match.teams[0];
  const team2 = match.teams[1];

  return `
    <div class="lm-page page">
      <div class="lm-header">
        <button class="lm-back" onclick="window.location.hash='/compete'">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div class="lm-header__title">
          <span class="badge badge--live" style="font-size:11px">● LIVE</span>
        </div>
        <div style="display: flex; gap: var(--s3); align-items: center;">
          <button onclick="window.location.hash='/match-chat'" style="background: var(--spark-soft); border: 1px solid var(--spark); color: var(--spark); padding: 4px 8px; border-radius: 4px; display: flex; align-items: center; gap: 4px; cursor: pointer;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            <span style="font-size: 10px; font-weight: 700;">Verify</span>
          </button>
          <div class="lm-header__viewers">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            ${match.viewers.toLocaleString()}
          </div>
        </div>
      </div>

      <!-- Scoreboard -->
      <div class="lm-scoreboard">
        <div class="lm-team">
          <div class="lm-team__logo" style="background:${team1.bg}">
            <img src="${team1.image}" style="width:70%; height:70%; object-fit:contain;" />
          </div>
          <div class="lm-team__name">${team1.name}</div>
          <div class="lm-team__score">${team1.score}</div>
        </div>
        <div class="lm-center">
          <div class="lm-center__vs">VS</div>
          <div class="lm-center__timer" id="match-timer">${match.timer}</div>
          <div class="lm-center__map">${match.map} • ${match.mode}</div>
        </div>
        <div class="lm-team">
          <div class="lm-team__logo" style="background:${team2.bg}">
            <img src="${team2.image}" style="width:70%; height:70%; object-fit:contain;" />
          </div>
          <div class="lm-team__name">${team2.name}</div>
          <div class="lm-team__score">${team2.score}</div>
        </div>
      </div>

      <!-- Stats Bar -->
      <div class="lm-stats-bar">
        <div class="lm-stat">
          <div class="lm-stat__value">${match.stats.totalAlive}</div>
          <div class="lm-stat__label">Alive</div>
        </div>
        <div class="lm-stat">
          <div class="lm-stat__value">${match.stats.totalPlayers}</div>
          <div class="lm-stat__label">Total</div>
        </div>
        <div class="lm-stat">
          <div class="lm-stat__value">${match.stats.circlePhase}</div>
          <div class="lm-stat__label">Circle</div>
        </div>
      </div>

      <!-- Alive Teams -->
      <div class="lm-section">
        <div class="lm-section__title">Teams Alive</div>
        <div class="lm-alive-bar">
          ${match.aliveTeams.map(team => `
            <div class="lm-alive-team">
              <span class="lm-alive-team__name">${team.tag}</span>
              <div class="lm-alive-team__bar">
                <div class="lm-alive-team__fill" style="width:${(team.alive / team.total) * 100}%;background:${team.color}${team.alive === 0 ? '40' : ''}"></div>
              </div>
              <span class="lm-alive-team__count" style="${team.alive === 0 ? 'opacity:0.3' : ''}">${team.alive}/${team.total}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Kill Feed -->
      <div class="lm-section">
        <div class="lm-section__title">Kill Feed</div>
        <div class="lm-kill-feed" id="kill-feed">
          ${match.killFeed.map(kill => `
            <div class="lm-kill">
              <span class="lm-kill__killer">${kill.killer}</span>
              <span class="lm-kill__action">${kill.action}</span>
              <span class="lm-kill__victim">${kill.victim}</span>
              <span class="lm-kill__weapon">${kill.weapon}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Reactions -->
      <div class="lm-reactions">
        <button class="lm-reaction" data-reaction="fire"></button>
        <button class="lm-reaction" data-reaction="skull"></button>
        <button class="lm-reaction" data-reaction="trophy"></button>
        <button class="lm-reaction" data-reaction="clap"></button>
        <button class="lm-reaction" data-reaction="wow"></button>
      </div>
    </div>
  `;
}

export function initLiveMatch() {
  // Reaction button animations
  document.querySelectorAll('.lm-reaction').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.style.transform = 'scale(1.3)';
      btn.style.background = 'rgba(255,255,255,0.15)';
      setTimeout(() => {
        btn.style.transform = 'scale(1)';
        btn.style.background = 'rgba(255,255,255,0.06)';
      }, 300);
    });
  });

  // Simulate timer countdown
  const timerEl = document.getElementById('match-timer');
  if (timerEl) {
    let [min, sec] = timerEl.textContent.split(':').map(Number);
    const interval = setInterval(() => {
      sec++;
      if (sec >= 60) { sec = 0; min++; }
      timerEl.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    }, 1000);

    // Cleanup when navigating away
    const observer = new MutationObserver(() => {
      if (!document.getElementById('match-timer')) {
        clearInterval(interval);
        observer.disconnect();
      }
    });
    observer.observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  }
}


