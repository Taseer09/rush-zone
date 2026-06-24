// ===================================================
// Rush Zone — Splash Screen Component
// Cinematic Cyber Runner Impact Sequence
// ===================================================

import { wait } from '../utils/animate.js';

export function renderSplash() {
  return `
    <div class="splash" id="splash-screen">
      <!-- Interactive Grid and Glow Backdrop -->
      <div class="splash__grid"></div>
      <div class="splash__ambient-glow"></div>
      
      <!-- Cyber Runner track & shockwave -->
      <div class="splash__runner-track">
        <div class="splash__shockwave" id="splash-shockwave"></div>
        <div class="splash__runner" id="splash-runner">
          <svg class="splash__runner-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Neon Glow Runner Figure (running right) -->
            <circle cx="68" cy="22" r="5" fill="var(--spark)"/>
            <polygon points="68,27 48,45 35,42 42,32 52,27" fill="var(--spark)"/>
            <polyline points="52,27 62,24 72,32" stroke="var(--spark)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="48,32 38,25 28,30" stroke="#FFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="48,45 58,62 52,80" stroke="var(--spark)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="42,42 28,48 18,65" stroke="#FFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <!-- Action speed lines -->
            <line x1="5" y1="30" x2="25" y2="30" stroke="var(--spark)" stroke-width="2" stroke-dasharray="4 4" opacity="0.6"/>
            <line x1="-5" y1="42" x2="20" y2="42" stroke="#8A2BE2" stroke-width="3" opacity="0.8"/>
            <line x1="10" y1="55" x2="30" y2="55" stroke="var(--spark)" stroke-width="2.5" opacity="0.7"/>
          </svg>
        </div>
      </div>

      <!-- Animated Split Logo Reveal (Hidden initially) -->
      <div class="splash__logo-container" id="splash-logo-container">
        <div class="splash__logo-text">
          <span class="splash__letter" style="--delay: 1">R</span>
          <span class="splash__letter" style="--delay: 2">U</span>
          <span class="splash__letter" style="--delay: 3">S</span>
          <span class="splash__letter" style="--delay: 4">H</span>
          <span class="splash__space"></span>
          <span class="splash__letter splash__letter--highlight" style="--delay: 5">Z</span>
          <span class="splash__letter splash__letter--highlight" style="--delay: 6">O</span>
          <span class="splash__letter splash__letter--highlight" style="--delay: 7">N</span>
          <span class="splash__letter splash__letter--highlight" style="--delay: 8">E</span>
        </div>
        <div class="splash__logo-glow">RUSH ZONE</div>
      </div>

      <!-- Futuristic loader bar -->
      <div class="splash__boot-loader">
        <div class="splash__boot-text">INITIALIZING ENGINE...</div>
        <div class="splash__boot-bar">
          <div class="splash__boot-bar-progress"></div>
        </div>
      </div>

      <p class="splash__brand-tagline">POWERED BY SPINNERS TECHNOLOGIES</p>
    </div>
  `;
}

export async function initSplash() {
  const splash = document.getElementById('splash-screen');
  const runner = document.getElementById('splash-runner');
  const shockwave = document.getElementById('splash-shockwave');
  const logoContainer = document.getElementById('splash-logo-container');
  const bootText = document.querySelector('.splash__boot-text');

  // 1. Trigger the runner dash shortly after splash loads
  setTimeout(() => {
    if (runner) {
      runner.classList.add('splash__runner--active');
    }
  }, 200);

  // 2. Impact at 0.6s (when runner hits center)
  setTimeout(() => {
    if (splash) {
      splash.classList.add('splash--shake');
      setTimeout(() => splash.classList.remove('splash--shake'), 400);
    }
    if (shockwave) {
      shockwave.classList.add('splash__shockwave--active');
    }
    if (logoContainer) {
      logoContainer.classList.add('splash__logo-container--active');
    }
  }, 600);

  // 3. Boot progress messages
  if (bootText) {
    setTimeout(() => { bootText.textContent = 'CONNECTING TO CORE SERVICES...'; }, 800);
    setTimeout(() => { bootText.textContent = 'LOADING PLAYER INTERFACE...'; }, 1500);
    setTimeout(() => { bootText.textContent = 'SECURE LEDGER AUTHORIZED...'; }, 2200);
    setTimeout(() => { bootText.textContent = 'WELCOME TO RUSH ZONE!'; }, 2900);
  }

  // 4. Exit splash screen
  await wait(3400);
  if (splash) {
    splash.classList.add('splash--done');
    await wait(600);
    splash.remove();
  }
}
