import { formatFC } from '../data/mock.js';

export function renderWalletCard(walletData, playerData) {
  // Get last 4 digits of UID for the card number
  const uidStr = playerData.uid.toString();
  const last4 = uidStr.length > 4 ? uidStr.slice(-4) : uidStr;

  return `
    <div class="fc-card-wrapper" style="width: 100%; max-width: 400px; margin: 0 auto;">
      <div class="fc-card-light premium-card-holo" id="fc-card" style="transition: transform 0.1s ease-out, box-shadow 0.1s ease-out;">
        
        <!-- Top Row -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; position: relative; z-index: 2;">
          <div style="display: flex; align-items: center;">
            <span class="display-font" style="color: var(--spark); font-size: 26px; font-weight: 800; letter-spacing: -1px;">RUSH</span>
            <span style="background: var(--spark); color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px; font-weight: 700; margin-left: 6px;">ZONE</span>
          </div>
          <div style="width: 36px; height: 36px; border-radius: 50%; background: rgba(255, 107, 44, 0.1); display: flex; align-items: center; justify-content: center; font-size: 18px;">
            
          </div>
        </div>

        <!-- Card Number Row -->
        <div style="margin-top: 20px; position: relative; z-index: 2;">
          <span class="display-font" style="color: #9CA3AF; font-size: 18px; letter-spacing: 4px; font-weight: 500;">.... .... .... ${last4}</span>
        </div>

        <!-- Balance Row -->
        <div style="margin-top: 24px; display: flex; justify-content: space-between; align-items: flex-end; position: relative; z-index: 2;">
          <div>
            <div style="color: #9CA3AF; font-size: 12px; letter-spacing: 1px; margin-bottom: 4px; font-weight: 600;">BALANCE</div>
            <div style="display: flex; align-items: baseline; gap: 8px;">
              <span id="fc-balance" class="display-font" style="color: var(--text); font-size: 34px; font-weight: 800; letter-spacing: -1px; display: inline-block;">${formatFC(walletData.balance)}</span>
              <span class="display-font" style="color: var(--text); font-size: 24px; font-weight: 400;">FC</span>
            </div>
            <div style="color: var(--spark); font-size: 12px; margin-top: 4px; font-weight: 600;">+1,200 FC bonus available</div>
          </div>
          
          <!-- SPARK ELITE Badge -->
          <div style="text-align: right; padding-bottom: 4px;">
            <div class="display-font" style="color: var(--spark); font-size: 14px; font-weight: 700; letter-spacing: 1px;">RUSH</div>
            <div class="display-font" style="color: var(--text); font-size: 14px; font-weight: 700; letter-spacing: 1px;">ZONE</div>
          </div>
        </div>

        <!-- Footer Row -->
        <div style="margin-top: 32px; display: flex; justify-content: space-between; align-items: flex-end; position: relative; z-index: 2;">
          <div>
            <div class="display-font" style="color: var(--text); font-size: 18px; font-weight: 700; letter-spacing: 1px;">${playerData.gamertag.toUpperCase()}</div>
            <div style="color: #9CA3AF; font-size: 12px; margin-top: 4px; font-weight: 500;">Member since Jan 2024</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 20px; margin-bottom: 4px;"></div>
            <div style="color: #9CA3AF; font-size: 12px; font-weight: 500;">${playerData.clan.tag} Legion</div>
          </div>
        </div>
        
      </div>
    </div>
  `;
}

export function initWalletCardInteraction() {
  const card = document.getElementById('fc-card');
  if (!card) return;

  // Desktop Mouse Tilt
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.boxShadow = `${-rotateY}px ${rotateX}px 20px rgba(255, 107, 44, 0.2)`;
    
    // Shift the holographic background
    card.style.setProperty('--bg-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--bg-y', `${(y / rect.height) * 100}%`);
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    card.style.boxShadow = 'none';
  });

  // Mobile Device Tilt (Gyroscope)
  if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
      const tiltX = Math.min(Math.max(e.beta - 45, -30), 30); // limit to +/- 30 deg
      const tiltY = Math.min(Math.max(e.gamma, -30), 30);
      
      const rotateX = (tiltX / 30) * -10;
      const rotateY = (tiltY / 30) * 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
  }
}

