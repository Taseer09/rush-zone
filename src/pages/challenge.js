// ===================================================
// SPARK ES — 1v1 Challenge Page
// Create and accept high-stakes custom 1v1 matches
// ===================================================

import { player, formatFC } from '../data/mock.js';
import { staggerChildren } from '../utils/animate.js';
import { showToast } from '../components/toast.js';

const mockOpenChallenges = [
  { id: 1, creator: 'VORTEX', rank: 'Apex', amount: 500, time: '2m ago', emoji: 'V' },
  { id: 2, creator: 'BLITZ', rank: 'Supernova', amount: 250, time: '12m ago', emoji: 'B' },
  { id: 3, creator: 'NOVA', rank: 'Blaze', amount: 1000, time: '1h ago', emoji: 'N' }
];

export function renderChallengePage() {
  return `
    <div class="challenge-page page">
      <!-- Intense Hero Banner -->
      <div style="position: relative; overflow: hidden; padding: var(--s5) var(--s4) var(--s6); background: linear-gradient(180deg, var(--bg-inset) 0%, var(--bg) 100%);">
        <div style="position: absolute; top: -50px; right: -50px; width: 200px; height: 200px; background: var(--spark); filter: blur(80px); opacity: 0.3; border-radius: 50%;"></div>
        <div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 1px; background: linear-gradient(90deg, transparent, var(--spark), transparent); opacity: 0.5;"></div>
        
        <div style="display: flex; align-items: center; gap: var(--s3); margin-bottom: var(--s4); position: relative; z-index: 2;">
          <button class="back-btn" onclick="window.history.back()" style="background: rgba(0,0,0,0.5); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); width: 40px; height: 40px; border-radius: 50%; color: #FFF; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          </button>
        </div>

        <div style="text-align: center; position: relative; z-index: 2;">
          <div style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: rgba(255,69,0,0.15); border: 1px solid rgba(255,69,0,0.3); padding: 4px 12px; border-radius: 20px; color: var(--spark); font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 12px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path></svg>
            High Stakes Only
          </div>
          <h1 style="font-size: 42px; margin: 0; font-family: var(--font-display); font-weight: 900; letter-spacing: 2px; text-transform: uppercase; color: var(--text-1); filter: drop-shadow(0 4px 10px rgba(255,69,0,0.2)); line-height: 1.1;">1v1 ARENA</h1>
          <p style="color: var(--text-2); font-size: var(--fs-sm); max-width: 280px; margin: 12px auto 0;">Put your FC where your mouth is. Challenge rivals to custom duels.</p>
        </div>
      </div>

      <div style="padding: 0 var(--s4) var(--s5); margin-top: -20px; position: relative; z-index: 5;">
        <!-- Premium Create Challenge Card -->
        <div class="card card--premium" style="padding: 24px; border: 1px solid var(--spark); background: linear-gradient(180deg, var(--bg-card) 0%, var(--bg-inset) 100%); box-shadow: var(--sh-md), inset 0 1px 0 rgba(255,255,255,0.05); margin-bottom: var(--s6); position: relative; overflow: hidden;">
          <!-- Animated glow line -->
          <div style="position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, var(--spark), transparent); animation: scanline 3s linear infinite;"></div>
          
          <h2 style="font-size: var(--fs-lg); margin-top: 0; margin-bottom: var(--s2); font-family: var(--font-display); text-transform: uppercase; letter-spacing: 1px; text-align: center;">Set Your Bounty</h2>
          
          <div style="background: var(--bg); border: 1px solid var(--border); padding: var(--s4); border-radius: 16px; margin-top: var(--s4); display: flex; flex-direction: column; align-items: center; box-shadow: inset 0 2px 10px rgba(0,0,0,0.05);">
            <div style="display: flex; align-items: center; justify-content: center; gap: var(--s2);">
              <span style="color: var(--spark); font-weight: 800; font-size: 24px; text-shadow: 0 0 10px rgba(255,69,0,0.5);">FC</span>
              <input type="number" id="challenge-amount" value="500" min="200" max="${player.fc}" style="background: transparent; border: none; color: var(--text-1); font-size: 56px; font-weight: 900; width: 220px; text-align: center; outline: none; font-family: var(--font-display); text-shadow: 0 4px 20px rgba(255,255,255,0.2);">
            </div>
          </div>

          <!-- Quick Select Chips -->
          <div style="display: flex; gap: 8px; justify-content: center; margin: 16px 0 24px;">
            <button class="quick-stake-btn" data-val="200" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-2); padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; cursor: pointer; transition: 0.2s;">200</button>
            <button class="quick-stake-btn" data-val="500" style="background: rgba(255,69,0,0.15); border: 1px solid var(--spark); color: var(--spark); padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; cursor: pointer; transition: 0.2s; box-shadow: 0 0 10px rgba(255,69,0,0.2);">500</button>
            <button class="quick-stake-btn" data-val="1000" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-2); padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; cursor: pointer; transition: 0.2s;">1000</button>
            <button class="quick-stake-btn" data-val="${player.fc}" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-2); padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; cursor: pointer; transition: 0.2s;">MAX</button>
          </div>

          <div style="display: flex; justify-content: space-between; font-size: 12px; color: var(--text-3); margin-bottom: 24px; padding: 0 8px;">
            <span>Min: 200 FC</span>
            <span>Available: <strong style="color:var(--text-1);">${formatFC(player.fc)} FC</strong></span>
          </div>

          <button id="create-challenge-btn" style="width: 100%; padding: 16px; font-size: 16px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; background: var(--spark-gradient); color: #FFF; border: none; border-radius: 12px; cursor: pointer; box-shadow: 0 4px 15px rgba(255,69,0,0.4); display: flex; align-items: center; justify-content: center; gap: 8px; transition: 0.2s;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3H6L17.5 14.5"></path><line x1="13" y1="19" x2="19" y2="13"></line><line x1="16" y1="16" x2="20" y2="20"></line><line x1="19" y1="21" x2="21" y2="19"></line></svg>
            Broadcast Challenge
          </button>
        </div>

        <!-- Open Challenges / Bounties -->
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--s4);">
          <span style="font-family: var(--font-display); font-size: 20px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px;">Live Bounties</span>
          <span class="badge badge--live" style="font-size: 10px;">${mockOpenChallenges.length} Open</span>
        </div>
        
        <div id="challenge-list" style="display: flex; flex-direction: column; gap: 16px;">
          ${mockOpenChallenges.map(c => `
            <div class="card bounty-card" style="padding: 0; display: flex; border: 1px solid var(--border); overflow: hidden; background: var(--bg-card); transition: transform 0.2s, box-shadow 0.2s;">
              <div style="width: 4px; background: ${c.amount >= 1000 ? 'var(--spark-gradient)' : 'var(--blue)'};"></div>
              <div style="padding: 16px; flex: 1; display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center; gap: 14px;">
                  <div class="avatar" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); width: 44px; height: 44px;">
                    <div style="font-size: 20px;">${c.emoji}</div>
                  </div>
                  <div>
                    <div style="font-weight: 800; font-size: 15px; letter-spacing: 0.5px;">${c.creator}</div>
                    <div style="font-size: 11px; color: var(--text-2); text-transform: uppercase; margin-top: 2px;">
                      <span style="color: ${c.amount >= 1000 ? 'var(--spark)' : 'var(--text-2)'}; font-weight: 700;">${c.rank}</span> • ${c.time}
                    </div>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 16px;">
                  <div style="text-align: right;">
                    <div style="font-weight: 900; font-size: 20px; color: ${c.amount >= 1000 ? 'var(--spark)' : 'var(--text-1)'}; letter-spacing: -0.5px;">${c.amount}</div>
                    <div style="font-size: 9px; color: var(--text-3); text-transform: uppercase; font-weight: 700; letter-spacing: 1px;">FC Prize</div>
                  </div>
                  <button class="btn accept-btn" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: var(--text-1); padding: 10px 14px; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; border-radius: 8px;">Accept</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <style>
        @keyframes scanline {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .bounty-card:active {
          transform: scale(0.98);
        }
        .bounty-card--accepted {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
          border-color: var(--spark) !important;
          box-shadow: 0 0 20px rgba(255,69,0,0.5);
        }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
        @keyframes slash {
          0% { opacity: 0; transform: scale(2) rotate(45deg); }
          10% { opacity: 1; transform: scale(1) rotate(45deg); }
          15% { opacity: 0; }
          100% { opacity: 0; }
        }
        @keyframes vsPulse {
          0% { transform: scale(0.5); opacity: 0; }
          50% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      </style>
    </div>
  `;
}

export function initChallengePage() {
  const container = document.getElementById('challenge-list');
  if (container) {
    staggerChildren(container, { delay: 50, distance: 15 });
  }

  const createBtn = document.getElementById('create-challenge-btn');
  const input = document.getElementById('challenge-amount');

  if (createBtn && input) {
    createBtn.addEventListener('click', () => {
      let amount = parseInt(input.value);
      if (isNaN(amount) || amount < 200) {
        showToast("Invalid Amount", "Minimum challenge amount is 200 FC.", "error");
        return;
      }
      if (amount > player.fc) {
        showToast("Insufficient Balance", "You don't have enough FC for this challenge.", "error");
        return;
      }
      if (window.isPlayerInMatch) {
        showToast("Action Blocked", "You are already in an active Bloodbath match!", "warning");
        return;
      }

      // 0. Remove any existing modal to prevent ID conflicts
      const existingModal = document.getElementById('challenge-create-modal');
      if (existingModal) existingModal.remove();

      // 1. Show intense confirmation modal
      const modalHtml = `
        <div id="challenge-create-modal" style="position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(8px); z-index: 1000; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s; padding: var(--s5);">
          <div style="background: linear-gradient(180deg, var(--bg-inset) 0%, var(--bg-card) 100%); border: 1px solid var(--spark); border-radius: 16px; padding: var(--s6); width: 100%; max-width: 400px; text-align: center; box-shadow: 0 0 50px rgba(255,69,0,0.15); transform: scale(0.9); transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
            <div style="color: var(--spark); margin-bottom: var(--s4);">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            </div>
            <h2 style="font-family: var(--font-display); text-transform: uppercase; margin: 0 0 12px; font-size: 24px; color: var(--text-1);">Broadcast Bounty?</h2>
            <p style="color: var(--text-2); font-size: 14px; margin-bottom: 24px; line-height: 1.5;">You are about to issue a global 1v1 challenge. <strong style="color:var(--spark);">${amount} FC</strong> will be locked in escrow for 24 hours or until a blood match concludes.</p>
            <div style="display: flex; gap: 12px;">
              <button id="cancel-create" style="flex: 1; padding: 14px; background: var(--bg); border: 1px solid var(--border); color: var(--text-2); border-radius: 8px; font-weight: 700; text-transform: uppercase; cursor: pointer;">Cancel</button>
              <button id="confirm-create" style="flex: 1; padding: 14px; background: var(--spark-gradient); border: none; color: #FFF; border-radius: 8px; font-weight: 800; text-transform: uppercase; box-shadow: 0 0 15px rgba(255,69,0,0.4); cursor: pointer;">Issue Challenge</button>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHtml);
      const modal = document.getElementById('challenge-create-modal');
      
      requestAnimationFrame(() => {
        modal.style.opacity = '1';
        modal.children[0].style.transform = 'scale(1)';
      });

      document.getElementById('cancel-create').addEventListener('click', () => {
        modal.style.opacity = '0';
        setTimeout(() => modal.remove(), 300);
      });

      document.getElementById('confirm-create').addEventListener('click', () => {
        modal.style.opacity = '0';
        setTimeout(() => modal.remove(), 300);

        // Proceed with broadcast
        createBtn.innerHTML = '<span class="spinner" style="display:inline-block; width:16px; height:16px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; animation: spin 1s linear infinite;"></span> Broadcasting...';
        createBtn.style.opacity = "0.7";
        createBtn.style.pointerEvents = "none";
        
        setTimeout(() => {
          // Add to list
          const newChallenge = document.createElement('div');
          newChallenge.className = "card bounty-card";
          newChallenge.style.padding = "0";
          newChallenge.style.display = "flex";
          newChallenge.style.border = "1px solid var(--spark)";
          newChallenge.style.overflow = "hidden";
          newChallenge.style.background = "var(--bg-card)";
          newChallenge.style.animation = "slideInUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
          newChallenge.innerHTML = `
            <div style="width: 4px; background: var(--spark-gradient);"></div>
            <div style="padding: 16px; flex: 1; display: flex; align-items: center; justify-content: space-between;">
              <div style="display: flex; align-items: center; gap: 14px;">
                <div class="avatar" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); width: 44px; height: 44px;">
                  <div style="font-size: 20px;">${player.gamertag.charAt(0)}</div>
                </div>
                <div>
                  <div style="font-weight: 800; font-size: 15px; letter-spacing: 0.5px;">${player.gamertag}</div>
                  <div style="font-size: 11px; color: var(--text-2); text-transform: uppercase; margin-top: 2px;">
                    <span style="color: var(--spark); font-weight: 700;">${player.rank.name}</span> • just now
                  </div>
                </div>
              </div>
              <div style="display: flex; align-items: center; gap: 16px;">
                <div style="text-align: right;">
                  <div style="font-weight: 900; font-size: 20px; color: var(--spark); letter-spacing: -0.5px;">${amount}</div>
                  <div style="font-size: 9px; color: var(--text-3); text-transform: uppercase; font-weight: 700; letter-spacing: 1px;">FC Prize</div>
                </div>
                <button class="btn" disabled style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--text-3); padding: 10px 14px; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; border-radius: 8px; opacity: 0.7;">Waiting</button>
              </div>
            </div>
          `;
          container.prepend(newChallenge);

          // Disable creation UI
          createBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            Active Challenge Pending
          `;
          createBtn.style.background = "var(--bg-inset)";
          createBtn.style.color = "var(--text-3)";
          createBtn.style.opacity = "1";
          input.disabled = true;
          document.querySelectorAll('.quick-stake-btn').forEach(btn => btn.style.pointerEvents = 'none');
          
          // Deduct mocked FC visually from player
          player.fc -= parseInt(amount);
          document.querySelectorAll('strong[style*="color:var(--text-1)"]').forEach(el => {
            if(el.innerText.includes('FC')) el.innerText = formatFC(player.fc) + ' FC';
          });
          
          // Show Matchmaking Radar Modal
          const radarHtml = `
            <div id="radar-modal" style="position: fixed; inset: 0; max-width: 480px; margin: 0 auto; background: rgba(0,0,0,0.9); backdrop-filter: blur(10px); z-index: 1500; display: flex; flex-direction: column; align-items: center; justify-content: center; animation: fadeIn 0.3s ease;">
              <h2 style="font-family: var(--font-display); text-transform: uppercase; letter-spacing: 2px; color: var(--text-1); margin-bottom: 40px; text-shadow: 0 0 10px rgba(255,255,255,0.2);">Searching Arena...</h2>
              
              <div class="radar-container">
                <div class="radar-grid"></div>
                <div class="radar-sweep"></div>
                <!-- Simulated Blips -->
                <div style="position: absolute; width: 6px; height: 6px; background: var(--spark); border-radius: 50%; top: 30%; left: 60%; box-shadow: 0 0 10px var(--spark); animation: pulse 2s infinite 0.5s;"></div>
                <div style="position: absolute; width: 6px; height: 6px; background: var(--spark); border-radius: 50%; top: 70%; left: 30%; box-shadow: 0 0 10px var(--spark); animation: pulse 2s infinite 1.2s;"></div>
              </div>
              
              <div style="margin-top: 40px; color: var(--spark); font-weight: 700; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">
                Bounty: ${amount} FC Locked
              </div>
              
              <button id="cancel-radar-btn" style="margin-top: 30px; background: transparent; border: 1px solid var(--border); color: var(--text-2); padding: 10px 20px; border-radius: 20px; font-size: 12px; cursor: pointer; text-transform: uppercase;">Retreat to Lobby</button>
            </div>
          `;
          document.body.insertAdjacentHTML('beforeend', radarHtml);
          
          document.getElementById('cancel-radar-btn').addEventListener('click', () => {
            const r = document.getElementById('radar-modal');
            r.style.opacity = '0';
            setTimeout(() => r.remove(), 300);
          });

          // After a few seconds, auto-close the radar to simulate "still searching" in background
          setTimeout(() => {
            const r = document.getElementById('radar-modal');
            if(r) {
              r.style.opacity = '0';
              setTimeout(() => r.remove(), 300);
            }
          }, 4000);

        }, 1000);
      });
    });
  }

  // Quick Stake Chips logic
  const quickBtns = document.querySelectorAll('.quick-stake-btn');
  if (quickBtns.length > 0 && input) {
    quickBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if(input.disabled) return;
        // Reset all
        quickBtns.forEach(b => {
          b.style.background = 'var(--bg)';
          b.style.borderColor = 'var(--border)';
          b.style.color = 'var(--text-2)';
          b.style.boxShadow = 'none';
        });
        // Highlight active
        btn.style.background = 'rgba(255,69,0,0.15)';
        btn.style.borderColor = 'var(--spark)';
        btn.style.color = 'var(--spark)';
        btn.style.boxShadow = '0 0 10px rgba(255,69,0,0.2)';
        
        // Update input
        input.value = btn.getAttribute('data-val');
      });
    });
    
    // Auto sync input typing with chips
    input.addEventListener('input', () => {
      quickBtns.forEach(b => {
        if (b.getAttribute('data-val') === input.value) {
          b.style.background = 'rgba(255,69,0,0.15)';
          b.style.borderColor = 'var(--spark)';
          b.style.color = 'var(--spark)';
          b.style.boxShadow = '0 0 10px rgba(255,69,0,0.2)';
        } else {
          b.style.background = 'var(--bg)';
          b.style.borderColor = 'var(--border)';
          b.style.color = 'var(--text-2)';
          b.style.boxShadow = 'none';
        }
      });
    });
  }

  // Accept button logic via Event Delegation
  const listContainer = document.getElementById('challenge-list');
  if (listContainer) {
    listContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.accept-btn');
      if (!btn) return;

      if (window.isPlayerInMatch) {
        showToast("Action Blocked", "You are already in an active Bloodbath match!", "warning");
        return;
      }
      
      const card = btn.closest('.bounty-card');
      const creatorName = card.querySelector('div[style*="font-weight: 800"]')?.innerText || 'Opponent';
      const stakeAmount = card.querySelector('div[style*="font-weight: 900"]')?.innerText || '500';

      // 0. Remove any existing modal to prevent ID conflicts
      const existingModal = document.getElementById('challenge-confirm-modal');
      if (existingModal) existingModal.remove();

      // 1. Show intense confirmation modal
      const modalHtml = `
        <div id="challenge-confirm-modal" style="position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(8px); z-index: 1000; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s; padding: var(--s5);">
          <div style="background: linear-gradient(180deg, var(--bg-inset) 0%, var(--bg-card) 100%); border: 1px solid var(--spark); border-radius: 16px; padding: var(--s6); width: 100%; max-width: 400px; text-align: center; box-shadow: 0 0 50px rgba(255,69,0,0.15); transform: scale(0.9); transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
            <div style="color: var(--spark); margin-bottom: var(--s4);">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            </div>
            <h2 style="font-family: var(--font-display); text-transform: uppercase; margin: 0 0 12px; font-size: 24px; color: var(--text-1);">Step Into The Arena?</h2>
            <p style="color: var(--text-2); font-size: 14px; margin-bottom: 24px; line-height: 1.5;">You are about to accept a blood match. <strong style="color:var(--spark);">${stakeAmount} FC</strong> will be locked in escrow. There is no turning back.</p>
            <div style="display: flex; gap: 12px;">
              <button id="cancel-challenge" style="flex: 1; padding: 14px; background: var(--bg); border: 1px solid var(--border); color: var(--text-2); border-radius: 8px; font-weight: 700; text-transform: uppercase; cursor: pointer;">Retreat</button>
              <button id="confirm-challenge" style="flex: 1; padding: 14px; background: var(--spark-gradient); border: none; color: #FFF; border-radius: 8px; font-weight: 800; text-transform: uppercase; box-shadow: 0 0 15px rgba(255,69,0,0.4); cursor: pointer;">Accept Bloodbath</button>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHtml);
      const modal = document.getElementById('challenge-confirm-modal');
      
      requestAnimationFrame(() => {
        modal.style.opacity = '1';
        modal.children[0].style.transform = 'scale(1)';
      });

      document.getElementById('cancel-challenge').addEventListener('click', () => {
        modal.style.opacity = '0';
        setTimeout(() => modal.remove(), 300);
      });

      document.getElementById('confirm-challenge').addEventListener('click', () => {
        // Remove modal
        modal.remove();

        // Transform the card inline
        card.classList.add('bounty-card--accepted');
        card.style.transition = 'all 0.3s ease';
        card.style.borderColor = 'var(--spark)';
        card.style.boxShadow = '0 0 20px rgba(255,69,0,0.5)';
        
        const btnArea = btn.parentElement;
        
        // Show Match Found countdown
        let count = 3;
        btnArea.innerHTML = `
          <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px;">
            <span style="color: var(--spark); font-weight: 900; font-size: 14px; text-transform: uppercase; animation: pulse 0.5s infinite alternate;">MATCH FOUND</span>
            <span style="font-size: 24px; color: var(--text-1); font-weight: 900; font-family: var(--font-display);" id="match-countdown">${count}</span>
          </div>
        `;

        const countdownInterval = setInterval(() => {
          count--;
          const counterEl = document.getElementById('match-countdown');
          if (counterEl) {
            if (count > 0) {
              counterEl.innerText = count;
              counterEl.style.animation = 'none';
              void counterEl.offsetWidth; // trigger reflow
              counterEl.style.animation = 'pulse 0.3s ease';
            } else {
              clearInterval(countdownInterval);
              counterEl.innerText = 'ENTER';
              
              // Deduct mocked FC visually from player
              player.fc -= parseInt(stakeAmount);
              document.querySelectorAll('strong[style*="color:var(--text-1)"]').forEach(el => {
                if(el.innerText.includes('FC')) el.innerText = formatFC(player.fc) + ' FC';
              });

              // Final UI update for the card
              btnArea.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px;">
                  <span style="color: var(--spark); font-weight: 800; font-size: 14px; text-transform: uppercase;">Bloodbath Active</span>
                  <span style="font-size: 11px; color: var(--text-2); font-weight: 700;">vs ${player.gamertag}</span>
                  <button class="btn enter-lobby-btn" style="background: var(--spark-gradient); border: none; color: #FFF; padding: 6px 12px; font-size: 10px; font-weight: 800; text-transform: uppercase; border-radius: 4px; cursor: pointer; margin-top: 2px;">Enter Lobby</button>
                </div>
              `;
              
              // Bind the newly created Enter Lobby button
              const lobbyBtn = card.querySelector('.enter-lobby-btn');
              if(lobbyBtn) {
                lobbyBtn.addEventListener('click', () => {
                  window.isPlayerInMatch = true;
                  openMatchLobby(creatorName, stakeAmount);
                });
                
                // Auto open the lobby the first time
                setTimeout(() => {
                  window.isPlayerInMatch = true;
                  openMatchLobby(creatorName, stakeAmount);
                }, 300);
              }
            }
          }
        }, 800);
      });
    });
  }
}

// Private Match Lobby UI
function openMatchLobby(opponentName, stakeAmount) {
  const lobbyHtml = `
    <div id="match-lobby-modal" style="position: fixed; inset: 0; max-width: 480px; margin: 0 auto; background: var(--bg); z-index: 3000; display: flex; flex-direction: column; animation: slideInUp 0.3s ease; border-left: 1px solid var(--border); border-right: 1px solid var(--border);">
      <!-- Header -->
      <div style="padding: var(--s4); background: var(--bg-card); border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <button id="close-lobby-btn" style="background: transparent; border: none; color: var(--text-1); padding: 8px; cursor: pointer;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          </button>
          <div>
            <div style="font-family: var(--font-display); font-size: 16px; font-weight: 800; text-transform: uppercase;">1v1 Match Lobby</div>
            <div style="font-size: 11px; color: var(--spark); font-weight: 700;">${player.gamertag} vs ${opponentName} • ${stakeAmount} FC Escrow Locked</div>
          </div>
        </div>
        <div style="display: flex; gap: 8px;">
          <button style="background: rgba(255,255,255,0.05); border: 1px solid var(--border); color: var(--text); padding: 8px 12px; border-radius: 8px; font-size: 12px; font-weight: 700;">Rules</button>
        </div>
      </div>
      
      <!-- Chat Area -->
      <div id="lobby-chat-area" style="flex: 1; overflow-y: auto; padding: var(--s4); display: flex; flex-direction: column; gap: var(--s3); background: var(--bg);">
        <!-- System Message -->
        <div style="text-align: center; margin-bottom: var(--s4);">
          <span style="background: rgba(255,69,0,0.1); color: var(--spark); font-size: 10px; font-weight: 800; text-transform: uppercase; padding: 4px 12px; border-radius: 12px; border: 1px solid rgba(255,69,0,0.2);">System: Both players verified. FC Locked.</span>
        </div>
        
        <!-- Admin Message -->
        <div style="display: flex; align-items: flex-start; gap: 12px; max-width: 85%;">
          <div class="avatar" style="background: var(--text-1); width: 32px; height: 32px; border: 2px solid var(--spark);"><span style="color:var(--bg); font-weight:900; font-size:14px;">A</span></div>
          <div>
            <div style="font-size: 11px; color: var(--spark); font-weight: 800; margin-bottom: 4px;">Admin Support <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path></svg></div>
            <div style="background: var(--bg-card); border: 1px solid var(--spark); padding: 12px; border-radius: 0 12px 12px 12px; font-size: 14px; line-height: 1.4;">
              Welcome to the Arena. I will be supervising this match.<br><br>
              <strong>Match Rules:</strong><br>
              1. Best of 3 matches.<br>
              2. No lag switching.<br>
              3. Upload final scoreboard screenshots here.<br><br>
              Do both players agree?
            </div>
            <div style="font-size: 10px; color: var(--text-3); margin-top: 4px;">Just now</div>
          </div>
        </div>
      </div>
      
      <!-- Input Area -->
      <div style="padding: var(--s4); background: var(--bg-card); border-top: 1px solid var(--border); display: flex; gap: 12px; align-items: center;">
        <input type="file" id="lobby-file-upload" accept="image/*" style="display: none;">
        <button id="attach-lobby-img" style="background: rgba(128,128,128,0.1); border: none; color: var(--text-2); width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
        </button>
        <input type="text" id="lobby-chat-input" placeholder="Message Admin & ${opponentName}..." style="flex: 1; background: var(--bg-inset); border: 1px solid var(--border); color: var(--text-1); padding: 12px 16px; border-radius: 24px; outline: none;">
        <button id="send-lobby-msg" style="background: var(--spark-gradient); border: none; color: #FFF; width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 4px 10px rgba(255,69,0,0.3);">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', lobbyHtml);

  document.getElementById('close-lobby-btn').addEventListener('click', () => {
    const lobby = document.getElementById('match-lobby-modal');
    lobby.style.animation = 'slideOutDown 0.3s ease forwards';
    setTimeout(() => lobby.remove(), 300);
  });

  const sendBtn = document.getElementById('send-lobby-msg');
  const input = document.getElementById('lobby-chat-input');
  const chatArea = document.getElementById('lobby-chat-area');
  const attachBtn = document.getElementById('attach-lobby-img');
  const fileInput = document.getElementById('lobby-file-upload');

  attachBtn.addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const msgHtml = `
        <div style="display: flex; align-items: flex-end; justify-content: flex-end; gap: 8px; margin-top: 8px;">
          <div>
            <div style="background: rgba(255,255,255,0.05); border: 1px solid var(--border); padding: 4px; border-radius: 12px 12px 0 12px; font-size: 14px;">
              <div style="width: 200px; height: 120px; background: linear-gradient(135deg, #1A0B05, #2D1B69); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                <span style="color: var(--text-2); font-size: 12px;">[Match Scoreboard Uploaded]</span>
              </div>
            </div>
            <div style="font-size: 10px; color: var(--text-3); text-align: right; margin-top: 4px;"><strong>${player.gamertag}</strong> • Just now</div>
          </div>
        </div>
      `;
      chatArea.insertAdjacentHTML('beforeend', msgHtml);
      chatArea.scrollTop = chatArea.scrollHeight;
      fileInput.value = ''; // reset
    }
  });

  const sendMsg = () => {
    if(!input.value.trim()) return;
    const msgHtml = `
      <div style="display: flex; align-items: flex-end; justify-content: flex-end; gap: 8px; margin-top: 8px;">
        <div>
          <div style="background: var(--spark-gradient); color: #FFF; padding: 10px 14px; border-radius: 12px 12px 0 12px; font-size: 14px;">
            ${input.value}
          </div>
          <div style="font-size: 10px; color: var(--text-3); text-align: right; margin-top: 4px;"><strong>${player.gamertag}</strong> • Just now</div>
        </div>
      </div>
    `;
    chatArea.insertAdjacentHTML('beforeend', msgHtml);
    input.value = '';
    chatArea.scrollTop = chatArea.scrollHeight;
  };

  sendBtn.addEventListener('click', sendMsg);
  input.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') sendMsg();
  });
}
