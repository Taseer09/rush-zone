// ===================================================
// SPARK ES — Profile Page
// Player identity & stats
// ===================================================

import { player } from '../data/mock.js';
import { staggerChildren, animateCounter } from '../utils/animate.js';
import { initPlayerCardAnimation } from '../components/player-card.js';
import { openBottomSheet } from '../components/bottom-sheet.js';

export function renderProfilePage() {
  const rank = player.rank;

  return `
    <div class="profile-page page">
      <!-- Cover -->
      <div class="profile-cover">
        <div class="profile-cover__gradient" style="background:${rank.bg}"></div>
        <div class="profile-cover__fade"></div>
        <button class="profile-settings" id="profile-settings-btn" aria-label="Settings">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        </button>
      </div>

      <!-- Avatar Section -->
      <div class="profile-avatar-section">
        <div style="position: relative; margin-bottom: var(--s1);" id="profile-avatar-container">
          <div class="avatar avatar--2xl" style="background:${rank.bg}; display: flex; align-items: center; justify-content: center; overflow: hidden;" id="profile-avatar-img">
            ${player.avatar_url ? `<img src="${player.avatar_url}" style="width: 100%; height: 100%; object-fit: cover;" />` : player.gamertag.charAt(0)}
          </div>
          <!-- Plus Icon Edit Button overlay -->
          <button id="profile-avatar-edit-btn" style="position: absolute; bottom: 4px; right: 4px; background: var(--spark); color: white; border: 2.5px solid var(--bg-card); width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: var(--sh-md); cursor: pointer; transition: transform 0.2s; z-index: 10;" onmousedown="this.style.transform='scale(0.9)'" onmouseup="this.style.transform='scale(1)'">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </button>
          <!-- Hidden File input -->
          <input type="file" id="profile-avatar-file-input" accept="image/*" style="display: none;" />
        </div>
        <div class="profile-name">${player.gamertag}</div>
        <div class="profile-uid">${player.uid} • Level ${player.level}</div>
        <div class="profile-badges">
          <span class="badge badge--accent">${rank.emblem} ${rank.name} ${rank.tier}</span>
        </div>
        
        <!-- Rank Progress Bar -->
        <div style="width: 100%; max-width: 300px; margin: 16px auto 0;">
          <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 8px;">
            <span style="color: var(--text-2); font-weight: 600;">MMR Progress</span>
            <span style="color: var(--text-3);"><span style="color: var(--spark);">${player.mmr}</span> / ${(Math.floor(player.mmr/500)+1)*500}</span>
          </div>
          <div class="rank-progress">
            <div class="rank-progress__fill" style="width: 0%;" data-progress="${(player.mmr % 500) / 500 * 100}"></div>
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="profile-stats">
        <div class="stats-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(70px, 1fr)); gap: 12px; padding: 0 var(--s5); text-align: center;">
          <div class="stat-item" style="background: var(--bg-card); padding: 12px 8px; border-radius: var(--r-md); box-shadow: var(--sh-card);">
            <div class="stat-item__value" id="stat-mmr" style="font-size: 13px; font-weight: 700; color: var(--spark);">${player.mmr}</div>
            <div class="stat-item__label" style="font-size: 10px; color: var(--text-3); text-transform: uppercase;">MMR</div>
          </div>
          <div class="stat-item" style="background: var(--bg-card); padding: 12px 8px; border-radius: var(--r-md); box-shadow: var(--sh-card);">
            <div class="stat-item__value" style="font-size: 13px; font-weight: 700; color: var(--spark);">${(player.stats.earnings / 1000).toFixed(1)}k</div>
            <div class="stat-item__label" style="font-size: 10px; color: var(--text-3); text-transform: uppercase;">Earnings</div>
          </div>
          <div class="stat-item" style="background: var(--bg-card); padding: 12px 8px; border-radius: var(--r-md); box-shadow: var(--sh-card);">
            <div class="stat-item__value" style="font-size: 13px; font-weight: 700;">${player.stats.winRate}%</div>
            <div class="stat-item__label" style="font-size: 10px; color: var(--text-3); text-transform: uppercase;">Win Rate</div>
          </div>
          <div class="stat-item" style="background: var(--bg-card); padding: 12px 8px; border-radius: var(--r-md); box-shadow: var(--sh-card);">
            <div class="stat-item__value" id="stat-matches" style="font-size: 13px; font-weight: 700;">${player.stats.matches}</div>
            <div class="stat-item__label" style="font-size: 10px; color: var(--text-3); text-transform: uppercase;">Matches</div>
          </div>
        </div>
      </div>

      <!-- Reputation -->
      <div class="profile-section">
        <div style="padding:0 var(--s5)">
          <div class="card card--premium" style="padding:var(--s4);display:flex;align-items:center;gap:var(--s3); flex-wrap: wrap;">
            <div style="color: #F1C40F;">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <div style="flex:1">
              <div style="font-weight:700;font-size:var(--fs-md)">Reputation Score</div>
              <div style="font-size:var(--fs-xs);color:var(--text-3)">Based on fair play, communication & sportsmanship</div>
            </div>
            <div style="font-size:var(--fs-2xl);font-weight:900;color:var(--spark)">${player.reputation}</div>
          </div>
        </div>
      </div>

      <!-- Achievements -->
      <div class="profile-section">
        <div class="section-header">
          <span class="section-header__title">Achievements</span>
          <span class="section-header__action" style="color:var(--text-3)">${player.achievements.filter(a=>a.earned).length}/${player.achievements.length}</span>
        </div>
        <div class="h-scroll">
          <div class="h-scroll__inner" id="achievements-list">
            ${player.achievements.map(a => `
              <div class="achievement ${a.earned ? 'achievement--earned' : ''}">
                <div class="achievement__icon">${a.icon}</div>
                <span class="achievement__name">${a.name}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Match History -->
      <div class="profile-section">
        <div class="section-header">
          <span class="section-header__title">Match History</span>
          <span class="section-header__action">View All</span>
        </div>
        <div id="match-history">
          ${player.matchHistory.map(m => {
            let placementClass = 'mh-item__placement--low';
            if (m.placement === 1) placementClass = 'mh-item__placement--1';
            else if (m.placement === 2) placementClass = 'mh-item__placement--2';
            else if (m.placement <= 5) placementClass = 'mh-item__placement--top';

            return `
              <div class="match-history-item">
                <div class="mh-item__placement ${placementClass}">#${m.placement}</div>
                <div class="mh-item__info">
                  <div class="mh-item__mode">${m.mode}</div>
                  <div class="mh-item__details">${m.map} • ${m.ago}</div>
                </div>
                <div class="mh-item__stats">
                  <div class="mh-item__kills">${m.kills} kills</div>
                  <div class="mh-item__time">${m.time}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Settings & Logout -->
      <div class="profile-section" style="margin-bottom: 32px;">
        <div style="padding: 0 var(--s5);">
          <button id="profile-logout-btn" class="btn" style="width: 100%; background: rgba(255,69,0,0.1); border: 1px solid rgba(255,69,0,0.3); color: var(--red); padding: 14px; border-radius: 12px; font-weight: 800; font-size: 14px; text-transform: uppercase; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            Logout
          </button>
        </div>
      </div>

    </div>
  `;
}

export function initProfilePage() {
  // Animate stats
  animateCounter(document.getElementById('stat-mmr'), player.mmr, { duration: 1000 });
  animateCounter(document.getElementById('stat-matches'), player.stats.matches, { duration: 1000 });

  // Stagger match history
  const history = document.getElementById('match-history');
  if (history) {
    staggerChildren(history, { delay: 60 });
  }

  // Animate the player rank progress bar
  initPlayerCardAnimation();

  // Settings Bottom Sheet
  const settingsBtn = document.getElementById('profile-settings-btn');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      const sheet = openBottomSheet(`
        <div style="padding: 16px; display: flex; flex-direction: column; gap: 12px;">
          <h3 style="margin: 0 0 16px; font-family: var(--font-display); text-transform: uppercase; letter-spacing: 1px;">Settings</h3>
          <button class="btn" style="width: 100%; padding: 16px; background: var(--bg-inset); border: 1px solid var(--border); color: var(--text-1); border-radius: 12px; font-weight: 700; text-align: left; display: flex; gap: 12px; align-items: center; cursor: pointer;" onclick="window.location.hash='/edit-profile'">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34"></path><polygon points="18 2 22 6 12 16 8 16 8 12 18 2"></polygon></svg>
            Edit Profile
          </button>
          <button class="btn" id="theme-toggle-btn" style="width: 100%; padding: 16px; background: var(--bg-inset); border: 1px solid var(--border); color: var(--text-1); border-radius: 12px; font-weight: 700; text-align: left; display: flex; gap: 12px; align-items: center; cursor: pointer;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            Toggle Theme
          </button>
        </div>
      `);
      
      // We must bind the event listener after the html is injected
      setTimeout(() => {
        const themeBtn = document.getElementById('theme-toggle-btn');
        if (themeBtn) {
          themeBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('spark-theme', next);
            sheet.close();
          });
        }
      }, 50);
    });
  }

  // Logout
  const logoutBtn = document.getElementById('profile-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      // Lazy import toast to avoid circular dependencies if any
      import('../components/toast.js').then(({ showToast }) => {
        showToast("Logged Out", "You have successfully logged out.", "success");
      });
    });
  }

  // Parallax Header Scrolling
  const pageContainer = document.getElementById('page-container');
  const coverGradient = document.querySelector('.profile-cover__gradient');

  if (pageContainer && coverGradient) {
    pageContainer.addEventListener('scroll', () => {
      if (!document.body.contains(coverGradient)) return;

      const scrollTop = pageContainer.scrollTop;
      if (scrollTop >= 0 && scrollTop < 400) {
        coverGradient.style.transform = `translateY(${scrollTop * 0.4}px)`;
      }
    });
  }

  // Direct Avatar Upload from Profile Screen
  const avatarEditBtn = document.getElementById('profile-avatar-edit-btn');
  const avatarFileInput = document.getElementById('profile-avatar-file-input');
  const avatarImgContainer = document.getElementById('profile-avatar-img');

  if (avatarEditBtn && avatarFileInput) {
    avatarEditBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Cooldown check
      const COOLDOWN_PERIOD = 7 * 24 * 60 * 60 * 1000;
      const now = Date.now();
      const lastAvatarChange = parseInt(localStorage.getItem('spark_last_avatar_change_time') || '0');
      const avatarTimeLeft = lastAvatarChange + COOLDOWN_PERIOD - now;
      
      if (avatarTimeLeft > 0) {
        const totalSecs = Math.max(0, Math.floor(avatarTimeLeft / 1000));
        const totalMins = Math.floor(totalSecs / 60);
        const totalHrs = Math.floor(totalMins / 60);
        const days = Math.floor(totalHrs / 24);
        const hrs = totalHrs % 24;
        const mins = totalMins % 60;
        
        let timeLeftStr = `${mins}m left`;
        if (days > 0) timeLeftStr = `${days}d ${hrs}h left`;
        else if (hrs > 0) timeLeftStr = `${hrs}h ${mins}m left`;

        import('../components/toast.js').then(({ showToast }) => {
          showToast("Change Locked", `Avatar cooldown active: ${timeLeftStr}`, "warning");
        });
        return;
      }
      
      avatarFileInput.click();
    });

    avatarFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        return;
      }

      if (file.size > 1.5 * 1024 * 1024) {
        alert('Please select an image smaller than 1.5 MB to ensure successful offline saving.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Url = event.target.result;
        
        // Save to mock and local storage
        import('../data/mock.js').then(({ updatePlayer }) => {
          updatePlayer({ avatar_url: base64Url });
          localStorage.setItem('spark_last_avatar_change_time', Date.now().toString());

          // Dynamic DOM update on profile page
          if (avatarImgContainer) {
            avatarImgContainer.innerHTML = `<img src="${base64Url}" style="width: 100%; height: 100%; object-fit: cover;" />`;
          }
          
          import('../components/toast.js').then(({ showToast }) => {
            showToast("Avatar Updated", "Custom profile picture saved successfully.", "success");
          });
        });
      };
      reader.readAsDataURL(file);
    });
  }
}



