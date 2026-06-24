// ===================================================
// Rush Zone — Official Admin Profile Page
// Public profile for the verified TASEER admin account
// ===================================================

import { officialAdmin, legendAdmin, formatNumber } from '../data/mock.js';
import { renderVerifiedBadge, renderOfficialLabel } from '../components/verified-badge.js';

export function renderAdminProfile(adminId) {
  const admin = adminId === 'SPARK-ADMIN-002' ? legendAdmin : officialAdmin;

  return `
    <div class="admin-profile page">
      <!-- Premium Cover -->
      <div style="position: relative; overflow: hidden; height: 260px;">
        <div style="position: absolute; inset: -50px; background: radial-gradient(circle at 50% 50%, var(--spark) 0%, rgba(138,43,226,0.6) 40%, var(--bg) 80%); filter: blur(40px); opacity: 0.4; animation: holoDrift 8s ease-in-out infinite alternate;"></div>
        <!-- Animated flame particles -->
        <div style="position: absolute; inset: 0; overflow: hidden;">
          <div style="position: absolute; bottom: 0; left: 20%; width: 4px; height: 60px; background: linear-gradient(to top, transparent, rgba(255,107,44,0.6)); border-radius: 50%; animation: flameDrift 2s ease-in-out infinite; filter: blur(2px);"></div>
          <div style="position: absolute; bottom: 0; left: 50%; width: 3px; height: 80px; background: linear-gradient(to top, transparent, rgba(255,215,0,0.5)); border-radius: 50%; animation: flameDrift 2.5s ease-in-out 0.5s infinite; filter: blur(2px);"></div>
          <div style="position: absolute; bottom: 0; left: 75%; width: 5px; height: 50px; background: linear-gradient(to top, transparent, rgba(255,107,44,0.4)); border-radius: 50%; animation: flameDrift 1.8s ease-in-out 1s infinite; filter: blur(3px);"></div>
        </div>
        <!-- Crown glow -->
        <div style="position: absolute; top: 30px; left: 50%; transform: translateX(-50%); width: 200px; height: 200px; background: radial-gradient(circle, rgba(255,107,44,0.15) 0%, transparent 70%); animation: verifiedPulse 3s ease-in-out infinite;"></div>
        <!-- Gradient fade -->
        <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 100px; background: linear-gradient(to top, var(--bg), transparent);"></div>
        <!-- Back button -->
        <button class="back-btn" onclick="window.history.back()" style="position: absolute; top: 16px; left: 16px; background: rgba(0,0,0,0.5); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); width: 40px; height: 40px; border-radius: 50%; color: #FFF; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        </button>
      </div>

      <!-- Avatar & Identity Glass Card -->
      <div style="display: flex; flex-direction: column; align-items: center; margin-top: -80px; position: relative; z-index: 5; padding: var(--s5); margin-left: var(--s4); margin-right: var(--s4); background: var(--bg-glass); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid var(--border); border-radius: 24px; box-shadow: var(--sh-lg);">
        <!-- Avatar with God-Mode ring -->
        <div style="position: relative; margin-top: -40px;">
          <div class="verified-avatar-ring" style="position: absolute; inset: -8px; border-radius: 50%; border: 3px dashed var(--spark); animation: verifiedRingSpin 8s linear infinite; opacity: 0.8; box-shadow: 0 0 15px var(--spark-soft);"></div>
          <div class="avatar avatar--2xl" style="background: linear-gradient(135deg, #FF6B2C, #FFD700); font-size: 38px; border: 4px solid var(--bg-card);">
            👑
          </div>
          <!-- Badge overlay -->
          <div style="position: absolute; bottom: -2px; right: -2px;">
            ${renderVerifiedBadge('md')}
          </div>
        </div>

        <!-- Name + Official Label -->
        <div style="text-align: center; margin-top: 16px;">
          <div style="display: flex; align-items: center; justify-content: center; gap: 8px;">
            <h1 style="font-size: 28px; font-weight: 900; letter-spacing: 1px; margin: 0; font-family: var(--font-display, inherit);">${admin.gamertag}</h1>
            ${renderVerifiedBadge('sm')}
          </div>
          <div style="margin-top: 6px;">
            ${renderOfficialLabel()}
          </div>
          <div style="color: var(--text-3); font-size: 12px; margin-top: 8px;">${admin.uid} • Level ${admin.level}</div>
        </div>

        <!-- Bio -->
        <div style="text-align: center; color: var(--text-2); font-size: 14px; line-height: 1.6; max-width: 320px; margin-top: 16px;">
          ${admin.bio}
        </div>

        <!-- Follower Stats & Action Buttons -->
        <div style="display: flex; flex-direction: column; width: 100%; margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--border); gap: 20px;">
          <div style="display: flex; align-items: center; justify-content: space-around; width: 100%;">
            <div style="text-align: center;">
              <div id="admin-follower-count" style="font-size: 20px; font-weight: 900; color: var(--text);">${formatNumber(admin.follower_count)}</div>
              <div style="font-size: 11px; color: var(--text-3); text-transform: uppercase; font-weight: 600;">Followers</div>
            </div>
            <div style="text-align: center;">
              <div style="font-size: 20px; font-weight: 900; color: var(--text);">${admin.following_count}</div>
              <div style="font-size: 11px; color: var(--text-3); text-transform: uppercase; font-weight: 600;">Following</div>
            </div>
          </div>
          <div style="display: flex; gap: 12px; width: 100%;">
            <button id="admin-follow-btn" style="flex: 1; padding: 12px 16px; border-radius: 24px; font-weight: 800; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; cursor: pointer; transition: all 0.3s ease; background: var(--spark-gradient); border: none; color: #FFF; box-shadow: 0 4px 15px rgba(255,107,44,0.4);">
              Follow
            </button>
            <button id="admin-support-btn" style="flex: 1; padding: 12px 16px; border-radius: 24px; font-weight: 800; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; cursor: pointer; transition: all 0.3s ease; background: var(--bg-inset); border: 1px solid var(--border); color: var(--text);">
              Support
            </button>
          </div>
        </div>
      </div>

      <!-- Admin Stats Grid -->
      <div style="padding: var(--s5); margin-top: var(--s4);">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: var(--s4);">
          <span style="font-size: 16px; font-weight: 800; letter-spacing: 0.5px;">Platform Stats</span>
          ${renderVerifiedBadge('sm')}
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
          <div class="card" style="padding: 20px; text-align: center; background: var(--bg-glass); backdrop-filter: blur(10px); border: 1px solid var(--border); box-shadow: var(--sh-card);">
            <div style="font-size: 24px; font-weight: 900; background: linear-gradient(135deg, #FF6B2C, #FFD700); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${admin.stats.tournaments_managed}</div>
            <div style="font-size: 11px; color: var(--text-3); text-transform: uppercase; font-weight: 600; margin-top: 4px;">Tournaments Managed</div>
          </div>
          <div class="card" style="padding: 20px; text-align: center; background: var(--bg-glass); backdrop-filter: blur(10px); border: 1px solid var(--border); box-shadow: var(--sh-card);">
            <div style="font-size: 24px; font-weight: 900; background: linear-gradient(135deg, #FF6B2C, #FFD700); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${admin.stats.disputes_resolved.toLocaleString()}</div>
            <div style="font-size: 11px; color: var(--text-3); text-transform: uppercase; font-weight: 600; margin-top: 4px;">Disputes Resolved</div>
          </div>
          <div class="card" style="padding: 20px; text-align: center; background: var(--bg-glass); backdrop-filter: blur(10px); border: 1px solid var(--border); box-shadow: var(--sh-card);">
            <div style="font-size: 24px; font-weight: 900; background: linear-gradient(135deg, #FF6B2C, #FFD700); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${admin.stats.matches_supervised.toLocaleString()}</div>
            <div style="font-size: 11px; color: var(--text-3); text-transform: uppercase; font-weight: 600; margin-top: 4px;">Matches Supervised</div>
          </div>
          <div class="card" style="padding: 20px; text-align: center; background: var(--bg-glass); backdrop-filter: blur(10px); border: 1px solid var(--border); box-shadow: var(--sh-card);">
            <div style="font-size: 24px; font-weight: 900; color: var(--red);">${admin.stats.bans_issued}</div>
            <div style="font-size: 11px; color: var(--text-3); text-transform: uppercase; font-weight: 600; margin-top: 4px;">Bans Issued</div>
          </div>
        </div>
      </div>

      <!-- Pinned Announcement -->
      <div style="padding: 0 var(--s5) var(--s6);">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: var(--s4);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--spark)" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          <span style="font-size: 16px; font-weight: 800; letter-spacing: 0.5px;">Pinned Announcement</span>
        </div>
        <div class="card" style="padding: 20px; border: 1px solid rgba(255,107,44,0.2); background: var(--bg-card); position: relative; overflow: hidden;">
          <div style="position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, #FF6B2C, #FFD700, transparent);"></div>
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #FF6B2C, #FFD700); display: flex; align-items: center; justify-content: center; font-size: 16px;">👑</div>
            <div>
              <div style="display: flex; align-items: center; gap: 6px;">
                <span style="font-weight: 800; font-size: 14px;">${admin.gamertag}</span>
                ${renderVerifiedBadge('sm')}
              </div>
              <div style="font-size: 11px; color: var(--text-3);">5m ago • Announcement</div>
            </div>
          </div>
          <div style="font-size: 14px; line-height: 1.6; color: var(--text);">
            🔥 Rush Zone Season 3 is LIVE! 🔥<br><br>
            New features this season:<br>
            • 1v1 Arena with FC escrow<br>
            • Clan Wars Leaderboard<br>
            • Reputation System overhaul<br><br>
            Prize pool increased to 500K FC across all tournaments. Play fair, grind hard. See you in the arena. 👑
          </div>
          <div style="display: flex; gap: 16px; margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--border); font-size: 13px; color: var(--text-2); font-weight: 600;">
            <span>❤️ 3.8K</span>
            <span>💬 512</span>
            <span>🔗 289</span>
          </div>
        </div>
      </div>

      <style>
        @keyframes flameDrift {
          0%, 100% { opacity: 0; transform: translateY(0) scaleY(1); }
          50% { opacity: 1; transform: translateY(-40px) scaleY(1.5); }
        }
        @keyframes holoDrift {
          0% { transform: scale(1) translate(0, 0); }
          50% { transform: scale(1.1) translate(-20px, 10px); }
          100% { transform: scale(0.95) translate(20px, -20px); }
        }
      </style>
    </div>
  `;
}

export function initAdminProfile(adminId) {
  const followBtn = document.getElementById('admin-follow-btn');
  const countEl = document.getElementById('admin-follower-count');

  if (!followBtn || !countEl) return;

  // Determine which admin we're on
  const admin = adminId === 'SPARK-ADMIN-002' ? legendAdmin : officialAdmin;

  let isFollowing = localStorage.getItem(`spark_following_${admin.id}`) === 'true';
  let count = admin.follower_count;

  // Restore state
  if (isFollowing) {
    count += 1;
    followBtn.innerText = 'Following';
    followBtn.style.background = 'rgba(255,255,255,0.1)';
    followBtn.style.color = 'var(--text)';
    followBtn.style.border = '1px solid var(--border)';
    followBtn.style.boxShadow = 'none';
    countEl.innerText = formatNumber(count);
  }

  followBtn.addEventListener('click', async () => {
    // Disable button during request
    followBtn.style.opacity = '0.6';
    followBtn.style.pointerEvents = 'none';

    // ==========================================
    // SIMULATED BACKEND API CALL (Supabase)
    // In production:
    // if (isFollowing) { await supabase.rpc('unfollow_user', { target_user_id: adminId }); }
    // else { await supabase.rpc('follow_user', { target_user_id: adminId }); }
    // ==========================================
    await new Promise(resolve => setTimeout(resolve, 400));

    isFollowing = !isFollowing;
    localStorage.setItem(`spark_following_${admin.id}`, isFollowing.toString());

    if (isFollowing) {
      count += 1;
      followBtn.innerText = 'Following';
      followBtn.style.background = 'rgba(255,255,255,0.1)';
      followBtn.style.color = 'var(--text)';
      followBtn.style.border = '1px solid var(--border)';
      followBtn.style.boxShadow = 'none';
    } else {
      count -= 1;
      followBtn.innerText = 'Follow';
      followBtn.style.background = 'linear-gradient(135deg, #FF6B2C, #FFD700)';
      followBtn.style.color = '#1A0B05';
      followBtn.style.border = 'none';
      followBtn.style.boxShadow = '0 4px 15px rgba(255,107,44,0.4)';
    }

    countEl.innerText = formatNumber(count);
    followBtn.style.opacity = '1';
    followBtn.style.pointerEvents = 'auto';
  });

  // Support Ticket Logic
  const supportBtn = document.getElementById('admin-support-btn');
  if (supportBtn) {
    supportBtn.addEventListener('click', async () => {
      // Dynamic import to avoid circular dependencies if any, or we can just import at top.
      const { openBottomSheet } = await import('../components/bottom-sheet.js');
      
      const sheetContent = `
        <div style="padding: var(--s4) var(--s5) calc(var(--s5) + env(safe-area-inset-bottom));">
          <h2 style="font-size: var(--fs-lg); margin-bottom: var(--s2);">Request Admin Support</h2>
          <p style="font-size: var(--fs-sm); color: var(--text-2); margin-bottom: var(--s4);">Please select the category of your issue. Providing false information may result in a permanent ban.</p>
          
          <div style="background: rgba(255,107,44,0.1); border-left: 3px solid var(--spark); padding: var(--s3); border-radius: var(--r-md); margin-bottom: var(--s4);">
            <div style="display: flex; gap: 8px; align-items: flex-start;">
              <span style="font-size: 16px;">⚠️</span>
              <div style="font-size: var(--fs-xs); color: var(--text-2); line-height: 1.4;">
                <strong style="color: var(--spark);">Gatekeeper Rule:</strong> Opening a priority ticket costs <strong>50 FC</strong>. This will be fully refunded if your claim is valid. Limit: 1 ticket per 24 hours.
              </div>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: var(--s3);">
            <button class="support-cat-btn" style="padding: 16px; background: var(--bg-inset); border: 1px solid var(--border); border-radius: var(--r-md); color: var(--text); font-weight: 600; font-size: var(--fs-sm); text-align: left; display: flex; justify-content: space-between; align-items: center;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 20px;">🏆</span> Tournament Dispute
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
            <button class="support-cat-btn" style="padding: 16px; background: var(--bg-inset); border: 1px solid var(--border); border-radius: var(--r-md); color: var(--text); font-weight: 600; font-size: var(--fs-sm); text-align: left; display: flex; justify-content: space-between; align-items: center;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 20px;">🚫</span> Report a Cheater
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
            <button class="support-cat-btn" style="padding: 16px; background: var(--bg-inset); border: 1px solid var(--border); border-radius: var(--r-md); color: var(--text); font-weight: 600; font-size: var(--fs-sm); text-align: left; display: flex; justify-content: space-between; align-items: center;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 20px;">💰</span> Wallet / FC Issue
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>
      `;
      
      const sheet = openBottomSheet(sheetContent);
      
      // Add event listeners to category buttons to show a "Coming Soon" or route to chat
      setTimeout(() => {
        const catBtns = document.querySelectorAll('.support-cat-btn');
        catBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            btn.innerHTML = `<span style="margin: 0 auto;">Processing...</span>`;
            setTimeout(() => {
              sheet.close();
              // For now, redirect to the support chat directly
              window.location.hash = '/support-chat';
            }, 800);
          });
        });
      }, 100);
    });
  }
}
