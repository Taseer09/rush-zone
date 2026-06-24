// ===================================================
// SPARK ES — Tournament Detail Page
// Full tournament view with brackets and standings
// ===================================================

import { tournaments, formatFC, formatTimeLeft, clans } from '../data/mock.js';

export function renderTournamentDetail(id) {
  const tournament = tournaments.find(t => t.id === id || t.id === String(id)) || tournaments[0];
  const isLive = tournament.status === 'live';
  const slotsPercent = (tournament.slots.filled / tournament.slots.total) * 100;

  // Check if player's team is already registered
  const registered = JSON.parse(localStorage.getItem('spark_registered_tournaments') || '{}');
  const isRegistered = !!registered[tournament.id];

  return `
    <div class="td-page page">
      <!-- Back button -->
      <button class="td-back" onclick="window.location.hash='/compete'">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      </button>

      <!-- Banner -->
      <div class="td-banner" style="background:${tournament.banner}">
        <div class="tc-banner__decor"></div>
        <div class="td-banner__content">
          <div class="td-banner__title">${tournament.name}</div>
          <div class="td-banner__badges">
            <span class="badge badge--mode">${tournament.mode}</span>
            <span class="badge badge--mode">${tournament.type.toUpperCase()}</span>
            ${isLive ? '<span class="badge badge--live">LIVE</span>' : ''}
          </div>
        </div>
      </div>

      <!-- Info Grid -->
      <div class="td-info-grid">
        <div class="td-info-item">
          <div class="td-info-item__value" style="color:var(--spark)">${formatFC(tournament.prizePool)} FC</div>
          <div class="td-info-item__label">Prize Pool</div>
        </div>
        <div class="td-info-item">
          <div class="td-info-item__value">${tournament.slots.filled}/${tournament.slots.total}</div>
          <div class="td-info-item__label">Slots</div>
        </div>
        <div class="td-info-item">
          <div class="td-info-item__value">${tournament.entryFee} FC</div>
          <div class="td-info-item__label">Entry Fee</div>
        </div>
        <div class="td-info-item">
          <div class="td-info-item__value">${isLive ? 'LIVE' : formatTimeLeft(tournament.startTime)}</div>
          <div class="td-info-item__label">${isLive ? 'Status' : 'Starts In'}</div>
        </div>
      </div>

      <!-- Slots Bar -->
      <div style="padding:0 var(--s5);margin-bottom:var(--s6)">
        <div class="tc-slots" style="font-size:var(--fs-sm)">
          <span style="font-weight:600;color:var(--text-2)">${tournament.slots.filled} registered</span>
          <div class="tc-slots__bar" style="height:6px">
            <div class="tc-slots__fill" style="width:${slotsPercent}%"></div>
          </div>
          <span style="color:var(--text-3)">${tournament.slots.total - tournament.slots.filled} left</span>
        </div>
      </div>

      <!-- Bracket -->
      <div class="td-section">
        <div class="td-section__title">Bracket Preview</div>
        <div class="td-bracket">
          ${generateBracketMatches()}
        </div>
      </div>

      <!-- Standings -->
      <div class="td-section">
        <div class="td-section__title">Current Standings</div>
        <div class="td-standings">
          ${clans.slice(0, 6).map((clan, i) => `
            <div class="td-standings__row">
              <span class="td-standings__pos td-standings__pos--${i + 1}">${i + 1}</span>
              <div style="width:28px;height:28px;border-radius:var(--r-xs);display:flex;align-items:center;justify-content:center;background:${clan.bg};font-size:14px"><img src="${clan.image}" style="width:70%; height:70%; object-fit:contain;" /></div>
              <span class="td-standings__name">${clan.name}</span>
              <span class="td-standings__pts">${Math.max(0, 150 - i * 22)} pts</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Rules -->
      <div class="td-section">
        <div class="td-section__title">Rules</div>
        <div class="card card--inset" style="padding:var(--s4)">
          <ul style="font-size:var(--fs-sm);color:var(--text-2);display:flex;flex-direction:column;gap:var(--s2);padding-left:var(--s5)">
            <li style="list-style:disc">Map: ${tournament.map}</li>
            <li style="list-style:disc">Mode: ${tournament.mode} — ${tournament.type}</li>
            <li style="list-style:disc">Entry fee is non-refundable after registration</li>
            <li style="list-style:disc">Teams must check in 15 minutes before start</li>
            <li style="list-style:disc">Match results are submitted automatically</li>
            <li style="list-style:disc">Prize distributed within 24 hours of completion</li>
          </ul>
        </div>
      </div>

      <!-- Register Button -->
      ${isLive ? `
        <div class="td-register">
          <button class="btn btn--primary btn--lg btn--full" onclick="window.location.hash='/match-chat'" style="background: var(--blue);">
            Verify Match Results
          </button>
        </div>
      ` : isRegistered ? `
        <div class="td-register">
          <button class="btn btn--primary btn--lg btn--full" disabled style="background: var(--bg-inset); color: var(--green); border: 1px solid rgba(46, 204, 113, 0.3); cursor: not-allowed; display: flex; align-items: center; justify-content: center; gap: 8px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Registered: ${registered[tournament.id].teamName}
          </button>
        </div>
      ` : `
        <div class="td-register">
          <button class="btn btn--primary btn--lg btn--full" id="register-tournament-btn">
            Register — ${tournament.entryFee} FC
          </button>
        </div>
      `}
    </div>
  `;
}

function generateBracketMatches() {
  const matchups = [
    { team1: 'Shadow Wolves', team2: 'Viper Squad', score1: 3, score2: 1, winner: 1 },
    { team1: 'Phoenix Rising', team2: 'Night Owls', score1: 2, score2: 3, winner: 2 },
    { team1: 'Dark Knights', team2: 'Storm Breakers', score1: 3, score2: 2, winner: 1 },
    { team1: 'Crimson Elite', team2: 'Iron Fist', score1: 1, score2: 3, winner: 2 },
  ];

  return matchups.map(m => `
    <div class="td-bracket-match">
      <div class="td-bracket-team ${m.winner === 1 ? 'td-bracket-team--winner' : ''}">${m.team1}</div>
      <div class="td-bracket-score">${m.score1}</div>
      <div style="width:1px;background:var(--divider);align-self:stretch"></div>
      <div class="td-bracket-score">${m.score2}</div>
      <div class="td-bracket-team ${m.winner === 2 ? 'td-bracket-team--winner' : ''}" style="text-align:right">${m.team2}</div>
    </div>
  `).join('');
}

export function initTournamentDetail(id) {
  const regBtn = document.getElementById('register-tournament-btn');
  if (regBtn) {
    const tournament = tournaments.find(t => t.id === id || t.id === String(id)) || tournaments[0];
    regBtn.addEventListener('click', () => {
      openRegistrationSheet(tournament);
    });
  }
}

// Slid-up custom registration sheet
function openRegistrationSheet(tournament) {
  const existingSheet = document.getElementById('registration-sheet-overlay');
  if (existingSheet) existingSheet.remove();

  const currentBalance = window.sparkPlayerBalance !== undefined ? window.sparkPlayerBalance : 14500;

  const sheetHtml = `
    <div id="registration-sheet-overlay" class="bottom-sheet-overlay">
      <div class="bottom-sheet" id="registration-sheet">
        <div class="bottom-sheet__handle-wrapper">
          <div class="bottom-sheet__handle"></div>
        </div>
        <div class="bottom-sheet__content">
          <h2 style="font-size: 20px; font-weight: 800; margin-bottom: 4px; text-transform: uppercase; color: var(--text);">Tournament Entry</h2>
          <p style="font-size: 12px; color: var(--text-3); margin-bottom: 20px;">Registering: <span style="color: var(--spark); font-weight: 700;">${tournament.name}</span></p>
          
          <form id="tourney-reg-form" style="display: flex; flex-direction: column; gap: 16px;">
            <div>
              <label style="display: block; font-size: 10px; font-weight: 800; color: var(--text-2); text-transform: uppercase; margin-bottom: 6px;">Team Name</label>
              <input required type="text" id="reg-team-name" placeholder="e.g. Shadow Wolves" style="width: 100%; background: var(--bg-inset); border: 1px solid var(--border); padding: 10px 14px; border-radius: 8px; color: var(--text); outline: none;">
            </div>

            <div style="background: var(--bg-inset); border: 1px solid var(--border); padding: 12px; border-radius: 8px;">
              <span style="display: block; font-size: 10px; font-weight: 800; color: var(--spark); text-transform: uppercase; margin-bottom: 8px;">Team Captain (You)</span>
              <div style="display: flex; gap: 10px;">
                <div style="flex: 1;">
                  <label style="display: block; font-size: 9px; color: var(--text-3); margin-bottom: 4px;">In-Game Name</label>
                  <input readonly type="text" value="PHANTOM" style="width: 100%; background: var(--bg-active); border: 1px solid var(--border); padding: 8px 12px; border-radius: 6px; color: var(--text-2); outline: none; font-weight: 700;">
                </div>
                <div style="flex: 1;">
                  <label style="display: block; font-size: 9px; color: var(--text-3); margin-bottom: 4px;">UID</label>
                  <input readonly type="text" value="28471930" style="width: 100%; background: var(--bg-active); border: 1px solid var(--border); padding: 8px 12px; border-radius: 6px; color: var(--text-2); outline: none; font-weight: 700;">
                </div>
              </div>
            </div>

            <div>
              <span style="display: block; font-size: 10px; font-weight: 800; color: var(--text-2); text-transform: uppercase; margin-bottom: 8px;">Roster Members</span>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <!-- Member 2 -->
                <div style="display: flex; gap: 8px; align-items: center;">
                  <span style="font-size: 11px; font-weight: 800; color: var(--text-3); width: 20px;">#2</span>
                  <input required type="text" id="reg-m2-name" placeholder="Name" style="flex: 1; background: var(--bg-inset); border: 1px solid var(--border); padding: 8px 12px; border-radius: 6px; color: var(--text); outline: none; font-size: 12px;">
                  <input required type="text" pattern="[0-9]{8}" placeholder="UID (8 Digits)" style="width: 110px; background: var(--bg-inset); border: 1px solid var(--border); padding: 8px 12px; border-radius: 6px; color: var(--text); outline: none; font-size: 12px;" id="reg-m2-uid">
                </div>
                <!-- Member 3 -->
                <div style="display: flex; gap: 8px; align-items: center;">
                  <span style="font-size: 11px; font-weight: 800; color: var(--text-3); width: 20px;">#3</span>
                  <input required type="text" id="reg-m3-name" placeholder="Name" style="flex: 1; background: var(--bg-inset); border: 1px solid var(--border); padding: 8px 12px; border-radius: 6px; color: var(--text); outline: none; font-size: 12px;">
                  <input required type="text" pattern="[0-9]{8}" placeholder="UID (8 Digits)" style="width: 110px; background: var(--bg-inset); border: 1px solid var(--border); padding: 8px 12px; border-radius: 6px; color: var(--text); outline: none; font-size: 12px;" id="reg-m3-uid">
                </div>
                <!-- Member 4 -->
                <div style="display: flex; gap: 8px; align-items: center;">
                  <span style="font-size: 11px; font-weight: 800; color: var(--text-3); width: 20px;">#4</span>
                  <input required type="text" id="reg-m4-name" placeholder="Name" style="flex: 1; background: var(--bg-inset); border: 1px solid var(--border); padding: 8px 12px; border-radius: 6px; color: var(--text); outline: none; font-size: 12px;">
                  <input required type="text" pattern="[0-9]{8}" placeholder="UID (8 Digits)" style="width: 110px; background: var(--bg-inset); border: 1px solid var(--border); padding: 8px 12px; border-radius: 6px; color: var(--text); outline: none; font-size: 12px;" id="reg-m4-uid">
                </div>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; font-size: 12px; color: var(--text-3); border-top: 1px solid var(--border); padding-top: 12px; margin-top: 4px;">
              <span>Entry Fee: <strong style="color:var(--spark);">${tournament.entryFee} FC</strong></span>
              <span>Balance: <strong style="color:var(--text);">${currentBalance} FC</strong></span>
            </div>

            <button type="submit" style="width: 100%; padding: 14px; background: var(--spark-gradient); border: none; color: #FFF; border-radius: 8px; font-weight: 800; text-transform: uppercase; cursor: pointer; box-shadow: 0 4px 15px rgba(255,107,44,0.3); margin-top: 8px;">
              Submit Entry
            </button>
          </form>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', sheetHtml);

  const overlay = document.getElementById('registration-sheet-overlay');
  const sheet = document.getElementById('registration-sheet');

  requestAnimationFrame(() => {
    overlay.classList.add('bottom-sheet-overlay--visible');
    sheet.classList.add('bottom-sheet--visible');
  });

  const closeSheet = () => {
    sheet.classList.remove('bottom-sheet--visible');
    overlay.classList.remove('bottom-sheet-overlay--visible');
    setTimeout(() => overlay.remove(), 400);
  };

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSheet();
  });

  const form = document.getElementById('tourney-reg-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (currentBalance < tournament.entryFee) {
      import('../components/toast.js').then(({ showToast }) => {
        showToast("Insufficient Balance", "You need more FC to register.", "error");
      });
      return;
    }

    const teamName = document.getElementById('reg-team-name').value;
    const m2Name = document.getElementById('reg-m2-name').value;
    const m2Uid = document.getElementById('reg-m2-uid').value;
    const m3Name = document.getElementById('reg-m3-name').value;
    const m3Uid = document.getElementById('reg-m3-uid').value;
    const m4Name = document.getElementById('reg-m4-name').value;
    const m4Uid = document.getElementById('reg-m4-uid').value;

    // Deduct balance globally
    if (window.updateSparkBalance) {
      window.updateSparkBalance(currentBalance - tournament.entryFee);
    }

    // Save registration locally
    const registered = JSON.parse(localStorage.getItem('spark_registered_tournaments') || '{}');
    registered[tournament.id] = {
      teamName,
      roster: [
        { name: 'PHANTOM', uid: '28471930' },
        { name: m2Name, uid: m2Uid },
        { name: m3Name, uid: m3Uid },
        { name: m4Name, uid: m4Uid }
      ]
    };
    localStorage.setItem('spark_registered_tournaments', JSON.stringify(registered));

    // Update slots locally
    tournament.slots.filled = Math.min(tournament.slots.total, tournament.slots.filled + 1);

    // Send WebSocket sync registration event to Admin Dashboard
    if (window.sparkSyncSocket && window.sparkSyncSocket.readyState === WebSocket.OPEN) {
      window.sparkSyncSocket.send(JSON.stringify({
        type: 'TOURNAMENT_REGISTER',
        tournamentId: tournament.id,
        team: {
          id: 'team_' + Date.now(),
          name: teamName,
          status: 'Paid Entry',
          captain: { name: 'PHANTOM', uid: '28471930' },
          members: [
            { name: m2Name, uid: m2Uid },
            { name: m3Name, uid: m3Uid },
            { name: m4Name, uid: m4Uid }
          ]
        }
      }));
    }

    import('../components/toast.js').then(({ showToast }) => {
      showToast("Registered Successfully", `Team "${teamName}" joined. Fee deducted.`, "success");
    });

    closeSheet();

    // Reload page details
    const pageContainer = document.getElementById('page-container');
    if (pageContainer) {
      pageContainer.innerHTML = renderTournamentDetail(tournament.id);
      initTournamentDetail(tournament.id);
    }
  });
}



