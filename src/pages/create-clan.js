import { createClan } from '../data/mock.js';

const PRESET_LOGOS = [
  { image: '/src/assets/logos/shadow_wolf.png', color: '#7B68EE', bg: 'linear-gradient(135deg, #4A3F8A, #2D1B69)' },
  { image: '/src/assets/logos/dragon.png', color: '#E74C3C', bg: 'linear-gradient(135deg, #8B2500, #CC3700)' },
  { image: '/src/assets/logos/ronin.png', color: '#3498DB', bg: 'linear-gradient(135deg, #1a3a5c, #2c5f8a)' },
  { image: '/src/assets/logos/skull.png', color: '#E67E22', bg: 'linear-gradient(135deg, #A04000, #D35400)' }
];

export function renderCreateClanPage() {
  return `
    <div class="page" style="background: var(--bg);">
      <div class="header-sticky">
        <button class="btn-icon" onclick="window.location.hash='/clans'">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        </button>
        <h1 class="header-sticky__title">Create Clan</h1>
        <button class="btn btn--primary btn--sm" id="btn-create-clan">Create</button>
      </div>

      <div style="padding: var(--s5);">
        
        <div class="form-group">
          <label class="form-label">Clan Name</label>
          <input type="text" class="form-input" id="cc-name" placeholder="e.g. Shadow Wolves" maxlength="20">
        </div>

        <div class="form-group">
          <label class="form-label">Clan Tag (3-4 Chars)</label>
          <input type="text" class="form-input" id="cc-tag" placeholder="e.g. SW" maxlength="4" style="text-transform: uppercase;">
        </div>
        
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-input" id="cc-desc" placeholder="Describe your clan..." rows="3"></textarea>
        </div>

        <div class="form-group" style="margin-top: var(--s6);">
          <label class="form-label">Select Clan Logo</label>
          <div style="font-size: var(--fs-xs); color: var(--text-3); margin-bottom: var(--s3);">
            For ethical reasons, custom image uploads are disabled. Choose from official insignias.
          </div>
          <div class="logo-grid" id="cc-logo-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--s3);">
            ${PRESET_LOGOS.map((logo, index) => `
              <div class="preset-logo ${index === 0 ? 'preset-logo--selected' : ''}" data-index="${index}" style="background: ${logo.bg}; padding: var(--s2);">
                <img src="${logo.image}" style="width: 100%; height: 100%; object-fit: contain; border-radius: 8px;" />
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    </div>
  `;
}

export function initCreateClanPage() {
  let selectedLogo = PRESET_LOGOS[0];
  
  // Logo selection logic
  const logoElements = document.querySelectorAll('.preset-logo');
  logoElements.forEach(el => {
    el.addEventListener('click', (e) => {
      logoElements.forEach(l => l.classList.remove('preset-logo--selected'));
      e.currentTarget.classList.add('preset-logo--selected');
      const idx = e.currentTarget.getAttribute('data-index');
      selectedLogo = PRESET_LOGOS[idx];
    });
  });

  // Creation logic
  document.getElementById('btn-create-clan').addEventListener('click', () => {
    const name = document.getElementById('cc-name').value.trim();
    const tag = document.getElementById('cc-tag').value.trim().toUpperCase();
    const desc = document.getElementById('cc-desc').value.trim();

    if (!name || !tag) {
      alert("Name and Tag are required!");
      return;
    }

    const newClan = createClan({
      name,
      tag,
      description: desc,
      image: selectedLogo.image,
      color: selectedLogo.color,
      bg: selectedLogo.bg
    });

    // Navigate to new clan
    window.location.hash = '/clan/' + newClan.id;
  });
}
