// ===================================================
// SPARK ES — Post Card Component
// Community social feed posts
// ===================================================

import { formatNumber, player } from '../data/mock.js';
import { renderVerifiedBadgeInline } from './verified-badge.js';

export function renderPostCard(post) {
  const timeAgo = getTimeAgo(post.timestamp);

  let mediaHTML = '';
  if (post.hasMedia) {
    mediaHTML = `
      <div class="reel-preview" style="margin: 12px 0;">
        <div class="reel-preview__content" style="background: ${post.mediaGradient || 'var(--bg-inset)'};"></div>
        <div class="reel-preview__overlay">
          <div class="reel-play-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </div>
        </div>
        <div class="reel-progress">
          <div class="reel-progress__fill"></div>
        </div>
      </div>
    `;
  }

  let matchHTML = '';
  if (post.matchResult) {
    const r = post.matchResult;
    matchHTML = `
      <div class="pc-match-result">
        <div class="pc-match-result__header">${r.mode}</div>
        <div class="pc-match-result__stats">
          <div class="pc-match-result__stat">
            <div class="pc-match-result__stat-val">#${r.placement}</div>
            <div class="pc-match-result__stat-label">Place</div>
          </div>
          <div class="pc-match-result__stat">
            <div class="pc-match-result__stat-val">${r.kills}</div>
            <div class="pc-match-result__stat-label">Kills</div>
          </div>
          <div class="pc-match-result__stat">
            <div class="pc-match-result__stat-val">${r.damage.toLocaleString()}</div>
            <div class="pc-match-result__stat-label">Damage</div>
          </div>
        </div>
      </div>
    `;
  }

  let challengeHTML = '';
  if (post.challengeResult) {
    const c = post.challengeResult;
    challengeHTML = `
      <div style="background: linear-gradient(180deg, #1A0B05 0%, #0A0A0A 100%); border: 1px solid var(--spark); border-radius: 12px; overflow: hidden; margin-top: 12px; margin-bottom: 12px; position: relative;">
        <div style="position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, var(--spark), transparent);"></div>
        <div style="padding: 16px; text-align: center;">
          <div style="font-size: 10px; color: var(--spark); font-weight: 800; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 12px;">Arena Bloodbath Concluded</div>
          <div style="display: flex; align-items: center; justify-content: center; gap: 20px;">
            <div style="text-align: right;">
              <div style="font-family: var(--font-display); font-weight: 900; font-size: 20px; color: #FFF;">${c.winner}</div>
              <div style="font-size: 11px; color: var(--green); font-weight: 700;">WINNER</div>
            </div>
            <div style="font-family: var(--font-display); font-size: 32px; font-weight: 900; color: var(--spark); font-style: italic;">VS</div>
            <div style="text-align: left;">
              <div style="font-family: var(--font-display); font-weight: 900; font-size: 20px; color: var(--text-3); text-decoration: line-through;">${c.loser}</div>
              <div style="font-size: 11px; color: var(--text-2); font-weight: 700;">DEFEATED</div>
            </div>
          </div>
          <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.05); font-size: 14px; font-weight: 700;">
            <strong style="color: var(--spark);">${c.winner}</strong> took <strong style="color: var(--spark);">${c.stake * 2} FC</strong>
          </div>
        </div>
      </div>
    `;
  }

  const typeLabels = {
    match: 'Match Result',
    clip: 'Clip',
    discussion: 'Discussion',
    recruitment: 'Recruiting',
    achievement: 'Achievement',
    announcement: 'Announcement',
  };

  const isOfficial = post.author.is_official === true;
  const officialBadgeHTML = isOfficial ? renderVerifiedBadgeInline() : '';
  const authorNameClick = isOfficial ? `onclick="window.location.hash='/admin-profile'" style="cursor:pointer;"` : '';

  return `
    <article class="post-card ${isOfficial ? 'post-card--official' : ''}" data-post-id="${post.id}">
      ${post.pinned ? '<div style="display: flex; align-items: center; gap: 6px; padding: 8px 16px; font-size: 11px; color: var(--spark); font-weight: 700; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid var(--border);"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> Pinned</div>' : ''}
      <div class="pc-header">
        <div class="avatar" style="background: ${isOfficial ? 'linear-gradient(135deg, #FF6B2C, #FFD700)' : post.author.rank.bg}" ${authorNameClick}>${post.author.emoji}</div>
        <div class="pc-header__info">
          <div class="pc-header__name" ${authorNameClick}>
            ${post.author.name}
            ${officialBadgeHTML}
            ${!isOfficial ? `<span class="badge badge--rank">${post.author.rank.emblem} ${post.author.rank.name}</span>` : ''}
          </div>
          <div class="pc-header__detail">
            <span class="pc-header__type">${typeLabels[post.type] || post.type}</span>
            <span>•</span>
            <span>[${post.author.clan}]</span>
            <span>•</span>
            <span>${timeAgo}</span>
          </div>
        </div>
      </div>
      ${!post.challengeResult ? `<div class="pc-content">${formatContent(post.content)}</div>` : ''}
      ${challengeHTML}
      ${matchHTML}
      ${mediaHTML}
      <div class="pc-actions">
        <button class="pc-action ${post.liked ? 'pc-action--liked' : ''}" data-action="like" data-post-id="${post.id}" data-likes="${post.likes}">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${post.liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <span class="like-count">${formatNumber(post.likes)}</span>
        </button>
        <button class="pc-action" data-action="comment">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          ${formatNumber(post.comments)}
        </button>
        <button class="pc-action" data-action="share">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          ${formatNumber(post.shares)}
        </button>
      </div>
    </article>
  `;
}

function getTimeAgo(timestamp) {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function formatContent(text) {
  return text
    .replace(/\n/g, '<br>')
    .replace(/#(\w+)/g, '<span class="text-accent">#$1</span>')
    .replace(/|🟢|||||||/g, (match) => `<span>${match}</span>`);
}

export function initPostActions() {
  document.querySelectorAll('.pc-action[data-action="like"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isLiked = btn.classList.toggle('pc-action--liked');
      const svg = btn.querySelector('svg');
      const countSpan = btn.querySelector('.like-count');
      let baseLikes = parseInt(btn.getAttribute('data-likes'));
      
      if (isLiked) {
        svg.setAttribute('fill', 'currentColor');
        btn.style.transform = 'scale(1.15)';
        setTimeout(() => { btn.style.transform = 'scale(1)'; }, 200);
        countSpan.textContent = formatNumber(baseLikes + 1);
      } else {
        svg.setAttribute('fill', 'none');
        countSpan.textContent = formatNumber(baseLikes);
      }
    });
  });

  document.querySelectorAll('.pc-action[data-action="share"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const originalHtml = btn.innerHTML;
      btn.innerHTML = 'Link Copied!';
      btn.style.color = 'var(--spark)';
      setTimeout(() => {
        btn.innerHTML = originalHtml;
        btn.style.color = '';
      }, 2000);
    });
  });

  document.querySelectorAll('.pc-action[data-action="comment"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCommentsModal();
    });
  });
}

function openCommentsModal() {
  if (document.getElementById('comments-modal')) return;
  const modalHTML = `
    <div class="modal-overlay" id="comments-modal" style="display: flex; opacity: 0; transition: opacity 0.3s ease; align-items: flex-end;">
      <div class="modal" style="transform: translateY(100%); transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); margin: 0; border-radius: 20px 20px 0 0; max-height: 80vh; display: flex; flex-direction: column; width: 100%;">
        <div class="modal__header" style="border-bottom: 1px solid var(--border); padding-bottom: 16px;">
          <h3 class="modal__title" style="text-align: center; width: 100%;">Comments</h3>
          <button class="modal__close" id="close-comments-modal" style="position: absolute; right: 20px;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div class="modal__body" id="comments-list" style="overflow-y: auto; flex: 1; padding: 16px 20px; display: flex; flex-direction: column; gap: 20px; margin-bottom: 0;">
          <!-- Mock Comment 1 -->
          <div style="display: flex; gap: 12px;">
            <div class="avatar avatar--sm" style="background: linear-gradient(135deg, #2AA198, #1A605A); flex-shrink: 0;">J</div>
            <div style="width: 100%;">
              <div style="font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 8px;">Joker <span style="font-size: 12px; color: var(--text-2); font-weight: 400;">2h ago</span></div>
              <div style="font-size: 14px; color: var(--text-1); margin-top: 4px;">Bro that was insane! How did you even see him through the smoke?</div>
              <div style="display: flex; gap: 16px; margin-top: 8px; font-size: 12px; color: var(--text-2); font-weight: 600;">
                <span class="comment-like-btn" style="display: flex; align-items: center; gap: 4px; cursor: pointer; user-select: none;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> 
                  <span class="like-counter">24</span>
                </span>
              </div>
            </div>
          </div>
          <!-- Mock Comment 2 -->
          <div style="display: flex; gap: 12px;">
            <div class="avatar avatar--sm" style="background: linear-gradient(135deg, #E67E22, #D35400); flex-shrink: 0;">S</div>
            <div style="width: 100%;">
              <div style="font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 8px;">SniperKing <span style="font-size: 12px; color: var(--text-2); font-weight: 400;">3h ago</span></div>
              <div style="font-size: 14px; color: var(--text-1); margin-top: 4px;">Drop your sensitivity settings ASAP 🔥</div>
              <div style="display: flex; gap: 16px; margin-top: 8px; font-size: 12px; color: var(--text-2); font-weight: 600;">
                <span class="comment-like-btn" style="display: flex; align-items: center; gap: 4px; cursor: pointer; user-select: none;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> 
                  <span class="like-counter">8</span>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div style="border-top: 1px solid var(--border); padding: 16px 20px; display: flex; gap: 12px; align-items: center; background: var(--bg-card); border-radius: 0 0 20px 20px;">
           <div class="avatar avatar--sm" style="background:${player.rank.bg}; flex-shrink: 0;">${player.gamertag.charAt(0)}</div>
           <input type="text" id="comment-input" placeholder="Add a comment..." style="flex: 1; background: var(--bg-inset); border: 1px solid var(--border); padding: 12px 16px; border-radius: 24px; color: var(--text-1); font-family: var(--font-main); font-size: 14px; outline: none;">
           <button id="submit-comment-btn" style="background: none; border: none; color: var(--spark); padding: 8px; cursor: pointer; border-radius: 50%; display: flex; align-items: center; justify-content: center;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);
  const modalEl = document.getElementById('comments-modal');
  
  requestAnimationFrame(() => {
    modalEl.style.opacity = '1';
    modalEl.querySelector('.modal').style.transform = 'translateY(0)';
  });

  const closeIt = () => {
    modalEl.style.opacity = '0';
    modalEl.querySelector('.modal').style.transform = 'translateY(100%)';
    setTimeout(() => modalEl.remove(), 300);
  };

  document.getElementById('close-comments-modal').addEventListener('click', closeIt);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closeIt();
  });

  const bindCommentActions = () => {
    modalEl.querySelectorAll('.comment-like-btn').forEach(btn => {
      // Remove old listener to prevent duplicates if rebound
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      newBtn.addEventListener('click', () => {
        const isLiked = newBtn.classList.toggle('liked');
        const svg = newBtn.querySelector('svg');
        const counter = newBtn.querySelector('.like-counter');
        let count = parseInt(counter.textContent);
        if (isLiked) {
          svg.setAttribute('fill', 'var(--spark)');
          svg.setAttribute('stroke', 'var(--spark)');
          newBtn.style.color = 'var(--spark)';
          counter.textContent = count + 1;
        } else {
          svg.setAttribute('fill', 'none');
          svg.setAttribute('stroke', 'currentColor');
          newBtn.style.color = 'var(--text-2)';
          counter.textContent = count - 1;
        }
      });
    });
  };

  bindCommentActions();

  // Submit comment
  const input = document.getElementById('comment-input');
  const submitBtn = document.getElementById('submit-comment-btn');

  const postComment = () => {
    const text = input.value.trim();
    if (!text) return;
    
    const commentsList = document.getElementById('comments-list');
    const newComment = document.createElement('div');
    newComment.style.cssText = 'display: flex; gap: 12px; animation: slideInUp 0.3s ease;';
    newComment.innerHTML = `
      <div class="avatar avatar--sm" style="background:${player.rank.bg}; flex-shrink: 0;">${player.gamertag.charAt(0)}</div>
      <div style="width: 100%;">
        <div style="font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 8px;">${player.gamertag} <span style="font-size: 12px; color: var(--text-2); font-weight: 400;">just now</span></div>
        <div style="font-size: 14px; color: var(--text-1); margin-top: 4px;">${text}</div>
        <div style="display: flex; gap: 16px; margin-top: 8px; font-size: 12px; color: var(--text-2); font-weight: 600;">
          <span class="comment-like-btn" style="display: flex; align-items: center; gap: 4px; cursor: pointer; user-select: none;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> 
            <span class="like-counter">0</span>
          </span>
        </div>
      </div>
    `;
    commentsList.appendChild(newComment);
    commentsList.scrollTop = commentsList.scrollHeight;
    input.value = '';
    bindCommentActions();
  };

  submitBtn.addEventListener('click', postComment);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') postComment();
  });
}
