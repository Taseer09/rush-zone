// ===================================================
// SPARK ES — Community Page
// Discord + Twitter + FACEIT social feed
// ===================================================

import { posts, player } from '../data/mock.js';
import { renderPostCard, initPostActions } from '../components/post-card.js';
import { staggerChildren } from '../utils/animate.js';

export function renderCommunityPage() {
  return `
    <div class="community-page page">
      <div class="community-header">
        <h1 class="community-header__title">Community</h1>
      </div>

      <!-- Tabs -->
      <div class="tabs" id="community-tabs" style="margin-bottom:var(--s4); overflow-x: auto; white-space: nowrap; padding-bottom: 4px;">
        <button class="tab tab--active" data-filter="all">Trending</button>
        <button class="tab" data-filter="latest">Latest</button>
        <button class="tab" data-filter="challenge">Challenges</button>
        <button class="tab" data-filter="clip">Clips</button>
        <button class="tab" data-filter="recruitment">Recruitment</button>
        <button class="tab" data-filter="match">Results</button>
      </div>

      <!-- Create Post Bar -->
      <div class="create-post-bar">
        <div class="avatar avatar--sm" style="background:${player.rank.bg}">${player.gamertag.charAt(0)}</div>
        <div class="create-post-bar__input">What's on your mind, ${player.gamertag}?</div>
      </div>

      <!-- Post Feed -->
      <div class="post-feed" id="community-feed">
        ${posts.map(p => renderPostCard(p)).join('')}
      </div>

      <!-- FAB -->
      <button class="fab" id="new-post-fab" aria-label="Create new post">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      </button>
    </div>
  `;
}

export function initCommunityPage() {
  // Init post like actions
  initPostActions();

  // ----- LOCAL SYNC WEBSOCKET -----
  try {
    const ws = new WebSocket('ws://localhost:8080');
    ws.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        if (payload.action === 'NEW_ANNOUNCEMENT') {
          const feed = document.getElementById('community-feed');
          if (feed) {
            // Unshift to mock data
            posts.unshift(payload.post);
            
            // Generate HTML using the render component
            const postHtml = renderPostCard(payload.post);
            
            // Create a wrapper to animate it in
            const wrapper = document.createElement('div');
            wrapper.innerHTML = postHtml;
            const newElement = wrapper.firstElementChild;
            newElement.style.opacity = '0';
            newElement.style.transform = 'translateY(-20px)';
            newElement.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            // Prepend to feed
            feed.prepend(newElement);
            
            // Trigger animation
            requestAnimationFrame(() => {
              newElement.style.opacity = '1';
              newElement.style.transform = 'translateY(0)';
            });
            
            // Re-init actions so the new like button works
            initPostActions();
          }
        }
      } catch (err) {
        console.error('Failed to parse WebSocket message:', err);
      }
    };
  } catch (err) {
    console.log('Sync server offline, running in mock mode.');
  }
  // --------------------------------

  // Tab filtering
  const tabs = document.getElementById('community-tabs');
  if (tabs) {
    tabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.tab');
      if (!tab) return;

      tabs.querySelectorAll('.tab').forEach(t => t.classList.remove('tab--active'));
      tab.classList.add('tab--active');

      const filter = tab.dataset.filter;
      filterPosts(filter);
    });
  }

  // Stagger feed items
  const feed = document.getElementById('community-feed');
  if (feed) {
    staggerChildren(feed, { delay: 60, distance: 10 });
  }

  // Create Post Modal Logic
  const fab = document.getElementById('new-post-fab');
  const postBar = document.querySelector('.create-post-bar');
  
  const openCreatePostModal = () => {
    if (document.getElementById('create-post-modal')) return;

    const modalHTML = `
      <div class="modal-overlay" id="create-post-modal" style="display: flex; opacity: 0; transition: opacity 0.3s ease;">
        <div class="modal" style="transform: translateY(20px); transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
          <div class="modal__header">
            <h3 class="modal__title">Create Post</h3>
            <button class="modal__close" id="close-post-modal">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
          <div class="modal__body" style="padding-top: 0;">
            <div style="display: flex; gap: 12px; margin-bottom: 16px;">
              <div class="avatar avatar--sm" style="background:${player.rank.bg}; flex-shrink: 0;">${player.gamertag.charAt(0)}</div>
              <textarea placeholder="What's on your mind, ${player.gamertag}?" style="width: 100%; min-height: 100px; background: transparent; border: none; color: var(--text-1); font-family: var(--font-main); font-size: 16px; resize: none; outline: none; padding-top: 8px;"></textarea>
            </div>
            
            <div style="margin-bottom: 16px;">
              <div style="font-size: 12px; color: var(--text-2); margin-bottom: 8px; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Select a Tag</div>
              <div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: none;" id="post-tags-container">
                <button class="btn btn--outline post-tag-btn" style="padding: 6px 14px; font-size: 12px; border-radius: 20px;">Clip</button>
                <button class="btn btn--outline post-tag-btn" style="padding: 6px 14px; font-size: 12px; border-radius: 20px;">Recruitment</button>
                <button class="btn btn--outline post-tag-btn" style="padding: 6px 14px; font-size: 12px; border-radius: 20px;">Result</button>
                <button class="btn btn--outline post-tag-btn" style="padding: 6px 14px; font-size: 12px; border-radius: 20px;">Discussion</button>
              </div>
            </div>
            
            <div style="display: flex; gap: 8px; border-top: 1px solid var(--border); padding-top: 16px;">
               <input type="file" id="post-media-upload" accept="image/*,video/*" style="display: none;">
               <button class="btn btn--outline" id="add-media-btn" style="flex: 1; padding: 8px; font-size: 13px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 6px;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg> Add Media</button>
            </div>
            
            <button class="btn btn--primary" id="submit-post-btn" style="width: 100%; margin-top: 24px; font-size: 16px; padding: 14px;">Post to Community</button>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modalEl = document.getElementById('create-post-modal');
    
    requestAnimationFrame(() => {
      modalEl.style.opacity = '1';
      modalEl.querySelector('.modal').style.transform = 'translateY(0)';
    });

    const closeIt = () => {
      modalEl.style.opacity = '0';
      modalEl.querySelector('.modal').style.transform = 'translateY(20px)';
      setTimeout(() => modalEl.remove(), 300);
    };

    document.getElementById('close-post-modal').addEventListener('click', closeIt);

    // Tag Selection Logic
    const tagBtns = modalEl.querySelectorAll('.post-tag-btn');
    tagBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tagBtns.forEach(b => {
          b.style.borderColor = 'var(--border)';
          b.style.color = 'var(--text-1)';
          b.style.background = 'transparent';
          b.style.boxShadow = 'none';
        });
        btn.style.borderColor = 'var(--spark)';
        btn.style.color = '#000';
        btn.style.background = 'var(--spark)';
        btn.style.boxShadow = '0 0 10px var(--spark-soft)';
      });
    });

    // Add Media Logic (Real File Input)
    const mediaBtn = document.getElementById('add-media-btn');
    const fileInput = document.getElementById('post-media-upload');
    
    mediaBtn.addEventListener('click', () => {
      fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        mediaBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--spark)" stroke-width="2" style="margin-right: 6px;"><polyline points="20 6 9 17 4 12"></polyline></svg> Media Attached';
        mediaBtn.style.borderColor = 'var(--spark)';
        mediaBtn.style.color = 'var(--spark)';
      }
    });
    
    document.getElementById('submit-post-btn').addEventListener('click', () => {
      const btn = document.getElementById('submit-post-btn');
      btn.innerHTML = 'Posting...';
      btn.style.opacity = '0.7';
      setTimeout(() => {
        closeIt();
      }, 800);
    });
  };

  if (fab) fab.addEventListener('click', openCreatePostModal);
  if (postBar) postBar.addEventListener('click', openCreatePostModal);
}

function filterPosts(filter) {
  const feed = document.getElementById('community-feed');
  if (!feed) return;

  let filtered;
  if (filter === 'all' || filter === 'latest') {
    filtered = filter === 'latest'
      ? [...posts].sort((a, b) => b.timestamp - a.timestamp)
      : [...posts].sort((a, b) => b.likes - a.likes);
  } else {
    filtered = posts.filter(p => p.type === filter);
  }

  feed.innerHTML = filtered.map(p => renderPostCard(p)).join('');
  staggerChildren(feed, { delay: 50, distance: 8 });
  initPostActions();
}
