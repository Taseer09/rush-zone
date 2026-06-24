// ===================================================
// SPARK ES — Wallet Page
// Premium FC wallet with Apple Card design
// ===================================================

import { wallet, player, formatFC, getTypeIcon } from '../data/mock.js';
import { renderWalletCard, initWalletCardInteraction } from '../components/wallet-card.js';
import { odometerCounter, staggerChildren } from '../utils/animate.js';

export function renderWalletPage() {
  return `
    <div class="wallet-page page">
      <div class="wallet-header">
        <h1 class="wallet-header__title">FC Wallet</h1>
      </div>

      <!-- Premium FC Card -->
      <div class="wallet-card-wrapper" style="display: flex; justify-content: center; width: 100%; padding: 0 var(--s5);">
        ${renderWalletCard(wallet, player)}
      </div>

      <!-- Wallet Quick Actions -->
      <div class="wallet-actions" style="display: flex; gap: 8px; justify-content: space-between; padding: 0 var(--s5); margin: 24px 0;">
        <button class="wallet-action" id="wa-add" onclick="document.getElementById('deposit-modal').style.display='flex'" style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px;">
          <div class="wallet-action__icon" style="background:var(--green-bg); width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </div>
          <span class="wallet-action__label" style="font-size: var(--fs-xs); font-weight: 600; text-align: center;">Add FC</span>
        </button>
        <button class="wallet-action" id="wa-withdraw" onclick="document.getElementById('withdraw-modal').style.display='flex'" style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px;">
          <div class="wallet-action__icon" style="background:var(--blue-bg); width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="7 11 12 6 17 11"/><line x1="12" y1="6" x2="12" y2="18"/></svg>
          </div>
          <span class="wallet-action__label" style="font-size: var(--fs-xs); font-weight: 600; text-align: center;">Withdraw</span>
        </button>
        <button class="wallet-action" id="wa-send" onclick="document.getElementById('send-modal').style.display='flex'" style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px;">
          <div class="wallet-action__icon" style="background:var(--purple-bg); width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </div>
          <span class="wallet-action__label" style="font-size: var(--fs-xs); font-weight: 600; text-align: center;">Send</span>
        </button>
      </div>

      <!-- Analytics Graph -->
      <div class="wallet-section">
        <div class="section-header">
          <span class="section-header__title">Analytics</span>
          <span class="section-header__action" style="color:var(--text-3)">Last 7 Days</span>
        </div>
        <div class="card card--glass" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 24px;">
            <div>
              <div style="color: var(--text-3); font-size: 12px; margin-bottom: 4px;">Earned</div>
              <div style="color: var(--green); font-size: 20px; font-weight: 700;">+2,450 FC</div>
            </div>
            <div style="text-align: right;">
              <div style="color: var(--text-3); font-size: 12px; margin-bottom: 4px;">Spent</div>
              <div style="color: var(--red); font-size: 20px; font-weight: 700;">-800 FC</div>
            </div>
          </div>
          <div style="display: flex; align-items: flex-end; justify-content: space-between; height: 100px; gap: 8px;">
            ${[40, 70, 30, 90, 50, 100, 60].map((h, i) => `
              <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px;">
                <div style="width: 100%; height: 100px; background: var(--bg-inset); border-radius: 4px; display: flex; align-items: flex-end; padding: 2px;">
                  <div class="analytics-bar" data-height="${h}" style="width: 100%; height: 0%; background: ${i === 5 ? 'var(--spark)' : 'var(--text-3)'}; border-radius: 2px; transition: height 1s cubic-bezier(0.34, 1.56, 0.64, 1);"></div>
                </div>
                <div style="font-size: 10px; color: var(--text-3); font-weight: bold;">${['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Recent Transactions -->
      <div class="wallet-section">
        <div class="section-header">
          <span class="section-header__title">Transactions</span>
          <span class="section-header__action" style="color:var(--text-3)">This Week</span>
        </div>
        <div class="wallet-tx-list" id="tx-list">
          ${wallet.transactions.map(tx => renderTransaction(tx)).join('')}
        </div>
      </div>

      <!-- Payment Methods -->
      <div class="wallet-section">
        <div class="section-header">
          <span class="section-header__title">Deposit Methods</span>
        </div>
        <div class="wallet-methods" style="display: flex; gap: 8px; flex-wrap: wrap; padding: 0 var(--s5);">
          <button class="wallet-method" onclick="document.getElementById('deposit-modal').style.display='flex'" style="flex: 1; min-width: 90px; display: flex; flex-direction: column; align-items: center; padding: 12px; background: var(--bg-inset); border-radius: var(--r-md); border: 1px solid var(--border);">
            <div class="wallet-method__logo" style="margin-bottom: 8px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
            </div>
            <span class="wallet-method__name" style="font-size: var(--fs-xs); font-weight: 600;">EasyPaisa</span>
          </button>
          <button class="wallet-method" onclick="document.getElementById('deposit-modal').style.display='flex'" style="flex: 1; min-width: 90px; display: flex; flex-direction: column; align-items: center; padding: 12px; background: var(--bg-inset); border-radius: var(--r-md); border: 1px solid var(--border);">
            <div class="wallet-method__logo" style="margin-bottom: 8px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            </div>
            <span class="wallet-method__name" style="font-size: var(--fs-xs); font-weight: 600;">JazzCash</span>
          </button>
          <button class="wallet-method" style="flex: 1; min-width: 90px; display: flex; flex-direction: column; align-items: center; padding: 12px; background: var(--bg-inset); border-radius: var(--r-md); border: 1px solid var(--border);">
            <div class="wallet-method__logo" style="margin-bottom: 8px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
            </div>
            <span class="wallet-method__name" style="font-size: var(--fs-xs); font-weight: 600;">Bank</span>
          </button>
        </div>
      </div>

      <!-- Rewards Summary -->
      <div class="wallet-section">
        <div class="section-header">
          <span class="section-header__title">Rewards Summary</span>
        </div>
        <div style="padding:0 var(--s5)">
          <div class="card card--premium" style="padding:var(--s5)">
            <div class="stats-grid stats-grid--3">
              <div class="stat-item">
                <div class="stat-item__value" style="color:var(--green)">8,700</div>
                <div class="stat-item__label">Winnings</div>
              </div>
              <div class="stat-item">
                <div class="stat-item__value" style="color:var(--yellow)">450</div>
                <div class="stat-item__label">Rewards</div>
              </div>
              <div class="stat-item">
                <div class="stat-item__value" style="color:var(--red)">-5,295</div>
                <div class="stat-item__label">Spent</div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  `;
}

function renderTransaction(tx) {
  const isPositive = tx.amount > 0;
  return `
    <div class="tx-item">
      <div class="tx-item__icon tx-item__icon--${tx.type}">
        ${getTypeIcon(tx.type)}
      </div>
      <div class="tx-item__info">
        <div class="tx-item__title">${tx.title}</div>
        <div class="tx-item__desc">${tx.desc} • ${tx.time}</div>
      </div>
      <div class="tx-item__amount ${isPositive ? 'tx-item__amount--pos' : 'tx-item__amount--neg'}">
        ${isPositive ? '+' : ''}${formatFC(tx.amount)} FC
      </div>
    </div>
  `;
}

export function initWalletPage() {
  // Wait for DOM
  setTimeout(() => {
    // Animate balance
    const balanceEl = document.getElementById('fc-balance');
    if (balanceEl) {
      odometerCounter(balanceEl, wallet.balance);
    }

    // Animate analytics bars
    const bars = document.querySelectorAll('.analytics-bar');
    bars.forEach((bar, index) => {
      setTimeout(() => {
        bar.style.height = bar.getAttribute('data-height') + '%';
      }, 100 + (index * 50));
    });

    // Stagger transactions
    staggerChildren(document.getElementById('tx-list'), { delay: 50, distance: 10 });

    // Modals Logic - Inject dynamically into body to avoid CSS issues
    let depositModal = document.getElementById('deposit-modal');
    if (!depositModal) {
      depositModal = document.createElement('div');
      depositModal.id = 'deposit-modal';
      depositModal.style.cssText = 'display: none; position: fixed; inset: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.8); z-index: 99999; align-items: center; justify-content: center; padding: var(--s5);';
      depositModal.innerHTML = `
        <div class="card card--glass" style="width: 100%; max-width: 400px; max-height: 90vh; overflow-y: auto; padding: var(--s6); position: relative;">
          <button id="close-deposit" style="position: absolute; top: var(--s4); right: var(--s4); background: none; border: none; color: var(--text-3); cursor: pointer;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <h2 style="font-family: var(--font-display); font-size: var(--fs-lg); margin-bottom: var(--s2); color: white;">Add FC (Manual Deposit)</h2>
          <p style="color: var(--text-2); font-size: var(--fs-xs); margin-bottom: var(--s5);">Please transfer funds to the Admin account below, then enter the amount and Transaction ID (TID) to receive FC.</p>
          
          <div style="background: var(--bg-inset); padding: var(--s4); border-radius: var(--r-md); border: 1px dashed var(--spark); margin-bottom: var(--s5); text-align: center;">
            <div style="font-size: var(--fs-xs); color: var(--text-3); text-transform: uppercase;">Easypaisa / JazzCash</div>
            <div style="font-size: var(--fs-lg); font-weight: 700; color: var(--spark); margin: var(--s1) 0; letter-spacing: 2px;">03282050009</div>
            <div style="font-size: var(--fs-xs); color: var(--text-2);">Account Title: Taseer Mehboob</div>
          </div>

          <div class="form-group" style="margin-bottom: var(--s4);">
            <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2);">Amount Deposited (PKR = FC)</label>
            <input type="number" id="deposit-amount" class="form-input" placeholder="e.g. 500" style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none;" />
          </div>

          <div class="form-group" style="margin-bottom: var(--s5);">
            <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2);">Transaction ID (TID)</label>
            <input type="text" id="deposit-tid" class="form-input" placeholder="e.g. 1234567890" style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none;" />
          </div>

          <button id="submit-deposit" style="width: 100%; padding: 16px; background: var(--green); color: white; border: none; border-radius: var(--r-md); font-family: var(--font-display); font-weight: 700; font-size: var(--fs-sm); cursor: pointer; text-transform: uppercase;">
            Submit For Verification
          </button>
        </div>
      `;
      document.body.appendChild(depositModal);
    }

    let withdrawModal = document.getElementById('withdraw-modal');
    if (!withdrawModal) {
      withdrawModal = document.createElement('div');
      withdrawModal.id = 'withdraw-modal';
      withdrawModal.style.cssText = 'display: none; position: fixed; inset: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.8); z-index: 99999; align-items: center; justify-content: center; padding: var(--s5);';
      withdrawModal.innerHTML = `
        <div class="card card--glass" style="width: 100%; max-width: 400px; max-height: 90vh; overflow-y: auto; padding: var(--s6); position: relative;">
          <button id="close-withdraw" style="position: absolute; top: var(--s4); right: var(--s4); background: none; border: none; color: var(--text-3); cursor: pointer;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <h2 style="font-family: var(--font-display); font-size: var(--fs-lg); margin-bottom: var(--s2); color: white;">Withdraw FC</h2>
          <p style="color: var(--text-2); font-size: var(--fs-xs); margin-bottom: var(--s5);">Request a withdrawal. Admin will transfer the funds to your account shortly.</p>
          
          <div class="form-group" style="margin-bottom: var(--s4);">
            <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2);">Amount to Withdraw (FC)</label>
            <input type="number" id="withdraw-amount" class="form-input" placeholder="e.g. 500" style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none;" />
          </div>

          <div class="form-group" style="margin-bottom: var(--s5);">
            <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2);">Your Easypaisa / JazzCash Number</label>
            <input type="text" id="withdraw-number" class="form-input" placeholder="03xx-xxxxxxx" style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none;" />
          </div>

          <button id="submit-withdraw" style="width: 100%; padding: 16px; background: var(--blue); color: white; border: none; border-radius: var(--r-md); font-family: var(--font-display); font-weight: 700; font-size: var(--fs-sm); cursor: pointer; text-transform: uppercase;">
            Request Withdrawal
          </button>
        </div>
      `;
      document.body.appendChild(withdrawModal);
    }

    let sendModal = document.getElementById('send-modal');
    if (!sendModal) {
      sendModal = document.createElement('div');
      sendModal.id = 'send-modal';
      sendModal.style.cssText = 'display: none; position: fixed; inset: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.8); z-index: 99999; align-items: center; justify-content: center; padding: var(--s5);';
      sendModal.innerHTML = `
        <div class="card card--glass" style="width: 100%; max-width: 400px; max-height: 90vh; overflow-y: auto; padding: var(--s6); position: relative;">
          <button id="close-send" style="position: absolute; top: var(--s4); right: var(--s4); background: none; border: none; color: var(--text-3); cursor: pointer;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <h2 style="font-family: var(--font-display); font-size: var(--fs-lg); margin-bottom: var(--s2); color: white;">Send FC</h2>
          <p style="color: var(--text-2); font-size: var(--fs-xs); margin-bottom: var(--s5);">Instantly transfer FC to your friends or teammates. No fees attached.</p>
          
          <div class="form-group" style="margin-bottom: var(--s4);">
            <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2);">Recipient's SPARK ID or Gamertag</label>
            <input type="text" id="send-target" class="form-input" placeholder="e.g. Phantom or 10045" style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none;" />
          </div>

          <div class="form-group" style="margin-bottom: var(--s5);">
            <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2);">Amount to Send (FC)</label>
            <input type="number" id="send-amount" class="form-input" placeholder="e.g. 100" style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none;" />
          </div>

          <button id="submit-send" style="width: 100%; padding: 16px; background: var(--purple); color: white; border: none; border-radius: var(--r-md); font-family: var(--font-display); font-weight: 700; font-size: var(--fs-sm); cursor: pointer; text-transform: uppercase;">
            Send FC Now
          </button>
        </div>
      `;
      document.body.appendChild(sendModal);
    }
    
    // Open Buttons
    const btnAddFC = document.getElementById('wa-add');
    const btnWithdraw = document.getElementById('wa-withdraw');
    
    // Deposit Method buttons (Easypaisa/Jazzcash)
    const depositMethods = document.querySelectorAll('.wallet-method');
    
    if (btnAddFC) btnAddFC.addEventListener('click', () => { depositModal.style.display = 'flex'; });
    if (btnWithdraw) btnWithdraw.addEventListener('click', () => { withdrawModal.style.display = 'flex'; });
    
    depositMethods.forEach(btn => {
      btn.addEventListener('click', () => { depositModal.style.display = 'flex'; });
    });

    // Close Buttons
    document.getElementById('close-deposit')?.addEventListener('click', () => { document.getElementById('deposit-modal').style.display = 'none'; });
    document.getElementById('close-withdraw')?.addEventListener('click', () => { document.getElementById('withdraw-modal').style.display = 'none'; });
    document.getElementById('close-send')?.addEventListener('click', () => { document.getElementById('send-modal').style.display = 'none'; });

    // Submit Mocks
    document.getElementById('submit-deposit')?.addEventListener('click', (e) => {
      const btn = e.target;
      const tid = document.getElementById('deposit-tid').value;
      const amt = document.getElementById('deposit-amount').value;
      if (!tid || !amt) return;
      btn.textContent = 'Verifying...';
      setTimeout(() => {
        btn.textContent = 'Deposit Pending Admin Approval!';
        btn.style.background = 'var(--bg-inset)';
        setTimeout(() => { 
          document.getElementById('deposit-modal').style.display = 'none'; 
          btn.textContent = 'Submit For Verification'; 
          btn.style.background = 'var(--green)'; 
          document.getElementById('deposit-tid').value = '';
          document.getElementById('deposit-amount').value = '';
        }, 2000);
      }, 1000);
    });

    document.getElementById('submit-withdraw')?.addEventListener('click', (e) => {
      const btn = e.target;
      const amt = document.getElementById('withdraw-amount').value;
      const num = document.getElementById('withdraw-number').value;
      if (!amt || !num) return;
      btn.textContent = 'Processing...';
      setTimeout(() => {
        btn.textContent = 'Withdrawal Requested!';
        btn.style.background = 'var(--bg-inset)';
        setTimeout(() => { 
          document.getElementById('withdraw-modal').style.display = 'none'; 
          btn.textContent = 'Request Withdrawal'; 
          btn.style.background = 'var(--blue)'; 
          document.getElementById('withdraw-amount').value = ''; 
          document.getElementById('withdraw-number').value = '';
        }, 2000);
      }, 1000);
    });

    document.getElementById('submit-send')?.addEventListener('click', (e) => {
      const btn = e.target;
      const target = document.getElementById('send-target').value;
      const amt = document.getElementById('send-amount').value;
      if (!target || !amt) return;
      btn.textContent = 'Processing Transfer...';
      setTimeout(() => {
        btn.textContent = `Successfully Sent ${amt} FC!`;
        btn.style.background = 'var(--bg-inset)';
        btn.style.color = 'var(--green)';
        setTimeout(() => { 
          document.getElementById('send-modal').style.display = 'none'; 
          btn.textContent = 'Send FC Now'; 
          btn.style.background = 'var(--purple)'; 
          btn.style.color = 'white';
          document.getElementById('send-target').value = ''; 
          document.getElementById('send-amount').value = '';
        }, 2000);
      }, 1000);
    });

  }, 50);

  initWalletCardInteraction();
}
