// ===================================================
// Rush Zone — Home Page
// Premium esports dashboard
// ===================================================

import { player, tournaments, posts, liveMatch, officialAdmin, legendAdmin } from '../data/mock.js';
import { renderPlayerCard, initPlayerCardAnimation } from '../components/player-card.js';
import { renderTournamentCard } from '../components/tournament-card.js';
import { renderQuickActions } from '../components/quick-actions.js';
import { renderMatchCard } from '../components/match-card.js';
import { renderPostCard } from '../components/post-card.js';
import { staggerChildren } from '../utils/animate.js';
import { renderVerifiedBadgeInline } from '../components/verified-badge.js';

import { renderPostSkeleton } from '../components/skeleton.js';

export function renderHomePage() {
  const featuredTournaments = tournaments.filter(t => t.status === 'upcoming').slice(0, 4);
  const trendingPosts = posts.slice(0, 3);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

  return `
    <div class="home-page page">
      <!-- Header -->
      <div class="home-header">
        <div class="home-header__left">
          <span class="home-header__brand">RUSH ZONE</span>
          <h1 class="home-header__greeting" style="font-size:var(--fs-2xl);margin:0">${greeting},<br>${player.gamertag}</h1>
        </div>
        <div class="home-header__right" style="display: flex; gap: 12px; align-items: center;">
          <button class="theme-toggle" id="theme-toggle" aria-label="Toggle dark mode" style="background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text); display: flex; align-items: center; justify-content: center;">
            <svg id="theme-icon-moon" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: none;"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            <svg id="theme-icon-sun" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: none;"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
          </button>
          <button onclick="window.location.hash='/support-chat'" class="inbox-btn" aria-label="Inbox" style="position: relative; background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text);">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            <span style="position: absolute; top: -4px; right: -4px; background: var(--blue); color: white; font-size: 10px; font-weight: bold; width: 16px; height: 16px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid var(--bg);">1</span>
          </button>
          <button class="notification-bell" id="notification-bell" style="position: relative; background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text);">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
            <span style="position: absolute; top: -4px; right: -4px; background: var(--spark); color: white; font-size: 10px; font-weight: bold; width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid var(--bg);">2</span>
          </button>
          <div class="avatar" style="background:${player.rank.bg}; margin-left: 4px;">
            ${player.avatar_url ? `<img src="${player.avatar_url}" style="width: 100%; height: 100%; object-fit: cover;" />` : player.gamertag.charAt(0)}
          </div>
        </div>
      </div>

      <!-- Player Identity Card -->
      <div class="home-section" id="home-player-card">
        ${renderPlayerCard(player)}
      </div>

      <!-- Quick Actions -->
      <div class="home-section" id="home-quick-actions">
        <div class="section-header">
          <span class="section-header__title">Quick Actions</span>
        </div>
        <div style="height:8px"></div>
        ${renderQuickActions()}
      </div>

      <!-- Official Admin Cards -->
      <div class="home-section" id="home-admin-card">
        <div style="padding: 0 var(--s5); margin-bottom: 16px; text-align: center;">
          <span style="font-size: 14px; font-weight: 800; color: var(--text-2); text-transform: uppercase; letter-spacing: 1px;">Platform Admins</span>
        </div>
        <div style="padding: 0 var(--s5); display: flex; flex-direction: column; align-items: center; gap: 16px;">
          <!-- Admin 1: TASEER -->
          <div onclick="window.location.hash='/admin-profile/${officialAdmin.id}'" class="card" style="width: 100%; max-width: 320px; padding: 14px 16px; display: flex; align-items: center; gap: 14px; cursor: pointer; border: 1px solid rgba(255,107,44,0.2); position: relative; overflow: hidden; transition: transform 0.2s, box-shadow 0.2s;">
            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, #FF6B2C, #FFD700, transparent);"></div>
            <div style="width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #FF6B2C, #FFD700); display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; box-shadow: 0 0 12px rgba(255,107,44,0.3);">👑</div>
            <div style="flex: 1; min-width: 0;">
              <div style="display: flex; align-items: center; gap: 6px;">
                <span style="font-weight: 800; font-size: 14px; letter-spacing: 0.5px;">${officialAdmin.gamertag}</span>
                ${renderVerifiedBadgeInline()}
              </div>
              <div style="font-size: 11px; color: var(--text-3); margin-top: 2px;">Founder • ${officialAdmin.follower_count.toLocaleString()} followers</div>
            </div>
          </div>
          
          <!-- Admin 2: LEGEND07 -->
          <div onclick="window.location.hash='/admin-profile/${legendAdmin.id}'" class="card" style="width: 100%; max-width: 320px; padding: 14px 16px; display: flex; align-items: center; gap: 14px; cursor: pointer; border: 1px solid rgba(255,107,44,0.2); position: relative; overflow: hidden; transition: transform 0.2s, box-shadow 0.2s;">
            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, #FF6B2C, #FFD700, transparent);"></div>
            <div style="width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #FF6B2C, #FFD700); display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; box-shadow: 0 0 12px rgba(255,107,44,0.3);">👑</div>
            <div style="flex: 1; min-width: 0;">
              <div style="display: flex; align-items: center; gap: 6px;">
                <span style="font-weight: 800; font-size: 14px; letter-spacing: 0.5px;">${legendAdmin.gamertag}</span>
                ${renderVerifiedBadgeInline()}
              </div>
              <div style="font-size: 11px; color: var(--text-3); margin-top: 2px;">Co-Founder • ${legendAdmin.follower_count.toLocaleString()} followers</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Featured Tournaments -->
      <div class="home-section" id="home-tournaments">
        <div class="section-header">
          <span class="section-header__title">Featured Tournaments</span>
          <a class="section-header__action" href="#/compete">See All</a>
        </div>
        <div class="h-scroll">
          <div class="h-scroll__inner">
            ${featuredTournaments.map(t => renderTournamentCard(t, 'featured')).join('')}
          </div>
        </div>
      </div>

      <!-- Live Tournaments -->
      <div class="home-section" id="home-live">
        <div class="section-header">
          <span class="section-header__title">Live Tournaments</span>
          <span class="badge badge--live">LIVE</span>
        </div>
        <div class="h-scroll">
          <div class="h-scroll__inner">
            ${tournaments.filter(t => t.status === 'live').map(t => renderTournamentCard(t, 'featured')).join('')}
          </div>
        </div>
      </div>

      <!-- Clan Activity -->
      <div class="home-section" id="home-clan">
        <div class="section-header">
          <span class="section-header__title">Clan Activity</span>
        </div>
        <div style="padding: 0 var(--s5)">
          <div class="card card--premium" style="padding: var(--s6) var(--s4); text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center;">
            <div style="font-family: var(--font-display); font-size: 28px; line-height: 1.2; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; text-align: center; background: var(--spark-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 15px rgba(255, 69, 0, 0.4)); margin-bottom: var(--s2);">
              Clans Coming Soon
            </div>
            <div style="font-size: var(--fs-xs); color: var(--text-3); max-width: 250px;">Prepare your squad for the ultimate warfare experience.</div>
          </div>
        </div>
      </div>

      <!-- Community Highlights -->
      <div class="home-section" id="home-community">
        <div class="section-header">
          <span class="section-header__title">Trending</span>
          <a class="section-header__action" href="#/community">See All</a>
        </div>
        <div id="home-feed-container" style="margin: 0 var(--s1); background: var(--bg-card); border-radius: var(--r-lg); overflow: hidden">
          ${[1, 2, 3].map(() => renderPostSkeleton()).join('')}
        </div>
      </div>

      <!-- Recommended Events -->
      <div class="home-section" id="home-recommended">
        <div class="section-header">
          <span class="section-header__title">Recommended</span>
        </div>
        <div style="padding: 0 var(--s5)">
          <div class="card card--premium" style="padding:var(--s5);border-left:3px solid var(--spark)">
            <div style="display:flex;align-items:center;gap:var(--s3)">
              <div style="font-size:24px"></div>
              <div>
                <div style="font-weight:700;font-size:var(--fs-md)">Daily Challenge Available</div>
                <div style="font-size:var(--fs-xs);color:var(--text-3)">Get 10 headshots to earn 50 FC bonus</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Notification Modal (Proper overlay, not full page) -->
    <div id="notification-modal" style="display: none; position: fixed; inset: 0; background: var(--bg-overlay); z-index: var(--z-modal); justify-content: center; align-items: center; padding: var(--s5);">
      <div style="background: var(--bg-card); width: 100%; max-width: 400px; border-radius: 20px; padding: var(--s5); animation: zoomIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); box-shadow: var(--sh-xl);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--s4);">
          <h3 style="margin: 0; font-size: var(--fs-lg);">Notifications</h3>
          <div style="display: flex; gap: var(--s2); align-items: center;">
            <button id="mark-all-read" style="font-size: var(--fs-xs); color: var(--spark); font-weight: 600; padding: 4px 8px;">Mark all as read</button>
            <button id="close-notifications" style="padding: 8px; border-radius: 50%; background: var(--bg-inset); display: flex; align-items: center; justify-content: center; width: 32px; height: 32px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
        </div>
        <div id="notification-list" style="display: flex; flex-direction: column; gap: var(--s3);">
          <div style="display: flex; gap: var(--s3); padding: var(--s3); background: var(--spark-soft); border-radius: var(--r-md); border-left: 3px solid var(--spark);">
            <div style="color: var(--spark);">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
            </div>
            <div>
              <div style="font-weight: 700; font-size: var(--fs-sm);">Clan War Starting Soon</div>
              <div style="font-size: var(--fs-xs); color: var(--text-2); margin-top: 4px;">Your Clan War starts in 10 minutes! Gear up.</div>
            </div>
          </div>
          <div style="display: flex; gap: var(--s3); padding: var(--s3); background: var(--green-bg); border-radius: var(--r-md); border-left: 3px solid var(--green);">
            <div style="color: var(--green);">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <div>
              <div style="font-weight: 700; font-size: var(--fs-sm);">Tournament Rewards</div>
              <div style="font-size: var(--fs-xs); color: var(--text-2); margin-top: 4px;">You received +500 FC from the weekend tournament.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <style>
      @keyframes zoomIn {
        from { transform: scale(0.95); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
    </style>
  `;
}

export function initHomePage() {
  // Theme toggle
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    const iconMoon = document.getElementById('theme-icon-moon');
    const iconSun = document.getElementById('theme-icon-sun');
    const isCurrentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    // Set initial icon visibility
    if (iconMoon && iconSun) {
      if (isCurrentlyDark) {
        iconSun.style.display = 'block';
        iconMoon.style.display = 'none';
      } else {
        iconMoon.style.display = 'block';
        iconSun.style.display = 'none';
      }
    }

    toggle.addEventListener('click', () => {
      const html = document.documentElement;
      const isDark = html.getAttribute('data-theme') === 'dark';
      html.setAttribute('data-theme', isDark ? 'light' : 'dark');
      localStorage.setItem('spark-theme', isDark ? 'light' : 'dark');
      
      // Update icons
      if (iconMoon && iconSun) {
        if (!isDark) {
          iconSun.style.display = 'block';
          iconMoon.style.display = 'none';
        } else {
          iconMoon.style.display = 'block';
          iconSun.style.display = 'none';
        }
      }
    });
  }

  // Animate sections
  const sections = document.querySelectorAll('.home-section');
  sections.forEach((section, i) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(12px)';
    section.style.transition = 'opacity 0.4s cubic-bezier(0,0,0.2,1), transform 0.4s cubic-bezier(0,0,0.2,1)';
    setTimeout(() => {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    }, 100 + i * 60);
  });

  // Simulate network fetch for feed
  setTimeout(() => {
    const feedContainer = document.getElementById('home-feed-container');
    if (feedContainer) {
      const trendingPosts = posts.slice(0, 3);
      feedContainer.innerHTML = trendingPosts.map(p => renderPostCard(p)).join('');
      // Fade in effect
      feedContainer.style.opacity = '0';
      requestAnimationFrame(() => {
        feedContainer.style.transition = 'opacity 0.4s ease';
        feedContainer.style.opacity = '1';
      });
      // Import and init post actions
      import('../components/post-card.js').then(m => m.initPostActions());
    }
  }, 1200); // 1.2s skeleton load

  // Notification Bell Click
  const bell = document.getElementById('notification-bell');
  const modal = document.getElementById('notification-modal');
  const closeBtn = document.getElementById('close-notifications');
  const markReadBtn = document.getElementById('mark-all-read');
  const notificationList = document.getElementById('notification-list');

  function closeModal() {
    modal.style.display = 'none';
    const container = document.getElementById('page-container');
    if (container) container.style.overflow = '';
  }

  if (bell && modal) {
    bell.addEventListener('click', () => {
      modal.style.display = 'flex';
      const container = document.getElementById('page-container');
      if (container) container.style.overflow = 'hidden';
      // Clear badge
      const badge = bell.querySelector('span');
      if (badge) badge.style.display = 'none';
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', closeModal);
  }
  
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  if (markReadBtn && notificationList) {
    markReadBtn.addEventListener('click', () => {
      notificationList.innerHTML = '<div style="text-align: center; color: var(--text-3); padding: var(--s4) 0; font-size: var(--fs-sm);">No new notifications</div>';
      setTimeout(closeModal, 800);
    });
  }

  // Animate the player card rank progress bar
  initPlayerCardAnimation();
}


