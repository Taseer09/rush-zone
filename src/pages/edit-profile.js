import { player, updatePlayer } from '../data/mock.js';

const COOLDOWN_PERIOD = 7 * 24 * 60 * 60 * 1000; // 1 week in milliseconds
const presetAvatars = [
  'https://api.dicebear.com/7.x/bottts/svg?seed=Shadow',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Phantom',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Legend',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Neon',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Vortex',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Rage'
];

function formatCooldownTime(ms) {
  const totalSecs = Math.max(0, Math.floor(ms / 1000));
  const totalMins = Math.floor(totalSecs / 60);
  const totalHrs = Math.floor(totalMins / 60);
  const days = Math.floor(totalHrs / 24);
  
  const hrs = totalHrs % 24;
  const mins = totalMins % 60;
  
  if (days > 0) return `${days}d ${hrs}h left`;
  if (hrs > 0) return `${hrs}h ${mins}m left`;
  return `${mins}m left`;
}

export function renderEditProfilePage() {
  const now = Date.now();
  
  // Cooldown calculation
  const lastGamertagChange = parseInt(localStorage.getItem('spark_last_gamertag_change_time') || '0');
  const gamertagTimeLeft = lastGamertagChange + COOLDOWN_PERIOD - now;
  const gamertagCooldownActive = gamertagTimeLeft > 0;
  
  const lastAvatarChange = parseInt(localStorage.getItem('spark_last_avatar_change_time') || '0');
  const avatarTimeLeft = lastAvatarChange + COOLDOWN_PERIOD - now;
  const avatarCooldownActive = avatarTimeLeft > 0;

  return `
    <div class="page" style="background: var(--bg);">
      <!-- Header -->
      <div class="header-sticky">
        <button class="btn-icon" onclick="window.location.hash='/profile'">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        </button>
        <h1 class="header-sticky__title">Edit Profile</h1>
        <button class="btn btn--primary btn--sm" id="btn-save-profile">Save</button>
      </div>

      <div style="padding: var(--s5);">
        <!-- Avatar Preview -->
        <div style="display: flex; flex-direction: column; align-items: center; margin-bottom: var(--s6);">
          <div class="avatar avatar--2xl" style="background:${player.rank.bg}; margin-bottom: var(--s3); overflow: hidden; display: flex; align-items: center; justify-content: center;" id="ep-avatar-preview">
            ${player.avatar_url ? `<img src="${player.avatar_url}" style="width: 100%; height: 100%; object-fit: cover;" />` : player.gamertag.charAt(0).toUpperCase()}
          </div>
          <div style="font-size: var(--fs-sm); color: var(--text-3);">Profile Identity Preview</div>
        </div>

        <!-- Form -->
        <!-- Gamertag section -->
        <div class="form-group" style="margin-bottom: var(--s5);">
          <label class="form-label" style="font-weight: 700;">Gamertag</label>
          ${gamertagCooldownActive ? `
            <div style="background: rgba(255,107,44,0.06); border: 1px solid rgba(255,107,44,0.15); border-radius: 12px; padding: 10px 14px; font-size: var(--fs-xs); color: var(--spark); font-weight: 600; display: flex; align-items: center; gap: 8px; margin-bottom: var(--s3);">
              <span>🔒 Name change locked. Cooldown active: <strong>${formatCooldownTime(gamertagTimeLeft)}</strong></span>
            </div>
          ` : ''}
          <input type="text" class="form-input" id="ep-gamertag" value="${player.gamertag}" placeholder="Enter your gamertag" ${gamertagCooldownActive ? 'disabled style="opacity: 0.6; cursor: not-allowed;"' : ''}>
          <div style="font-size: var(--fs-xs); color: var(--text-3); margin-top: var(--s2);">Your gamertag uniquely identifies you in tournaments. Can be changed once a week.</div>
        </div>

        <!-- Avatar Grid section -->
        <div class="form-group" style="margin-bottom: var(--s5); margin-top: var(--s6);">
          <label class="form-label" style="font-weight: 700;">Select Preset Gaming Avatar</label>
          ${avatarCooldownActive ? `
            <div style="background: rgba(255,107,44,0.06); border: 1px solid rgba(255,107,44,0.15); border-radius: 12px; padding: 10px 14px; font-size: var(--fs-xs); color: var(--spark); font-weight: 600; display: flex; align-items: center; gap: 8px; margin-bottom: var(--s3);">
              <span>🔒 Avatar change locked. Cooldown active: <strong>${formatCooldownTime(avatarTimeLeft)}</strong></span>
            </div>
          ` : ''}
          
          <div class="avatar-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: var(--s2); ${avatarCooldownActive ? 'opacity: 0.5; pointer-events: none;' : ''}">
            ${presetAvatars.map(av => {
              const isSelected = player.avatar_url === av;
              return `
                <div class="avatar-option" data-url="${av}" style="aspect-ratio: 1; border-radius: 16px; border: 2.5px solid ${isSelected ? 'var(--spark)' : 'var(--border)'}; background: var(--bg-inset); padding: 8px; cursor: ${avatarCooldownActive ? 'not-allowed' : 'pointer'}; display: flex; align-items: center; justify-content: center; transition: all 0.2s; box-shadow: ${isSelected ? 'var(--sh-orange)' : 'none'};">
                  <img src="${av}" style="width: 100%; height: 100%; object-fit: contain; border-radius: 10px;" />
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Custom Avatar File Upload -->
        <div class="form-group" style="margin-bottom: var(--s6);">
          <label class="form-label" style="font-weight: 700;">Upload Custom Avatar Image</label>
          <div style="display: flex; flex-direction: column; gap: var(--s2);">
            <!-- Hidden file input -->
            <input type="file" id="ep-avatar-file" accept="image/*" style="display: none;">
            
            <!-- Styled Trigger Button -->
            <button class="btn btn--secondary btn--full" id="ep-upload-btn" style="cursor: ${avatarCooldownActive ? 'not-allowed' : 'pointer'}; opacity: ${avatarCooldownActive ? '0.6' : '1'}; display: flex; align-items: center; justify-content: center; gap: 8px;" ${avatarCooldownActive ? 'disabled' : ''}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              Choose Custom Image
            </button>
            <div id="ep-file-info" style="font-size: var(--fs-xs); color: var(--text-3); text-align: center; margin-top: var(--s1);">
              ${player.avatar_url && !presetAvatars.includes(player.avatar_url) ? '✓ Custom image loaded' : 'No file selected'}
            </div>
          </div>
        </div>

        <!-- Dev options -->
        <div style="margin-top: var(--s8); padding-top: var(--s6); border-top: 1px solid var(--border);">
          <h3 style="color: var(--text); font-size: var(--fs-sm); margin-bottom: var(--s2);">Developer / Testing Options</h3>
          <p style="color: var(--text-3); font-size: var(--fs-xs); margin-bottom: var(--s4);">Skip the 1-week cooldown delay instantly for testing both change features, or reset all app storage.</p>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <button class="btn btn--secondary btn--full" style="border-color: var(--spark-border); color: var(--spark);" id="btn-reset-cooldowns">
              ⚡ Clear weekly Cooldown Locks
            </button>
            <button class="btn btn--secondary btn--full" style="color: #ef4444; border-color: rgba(239, 68, 68, 0.3);" id="btn-reset-data">
              Reset All Prototype Data
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initEditProfilePage() {
  const btnSave = document.getElementById('btn-save-profile');
  const inputGamertag = document.getElementById('ep-gamertag');
  const avatarPreview = document.getElementById('ep-avatar-preview');
  const avatarOptions = document.querySelectorAll('.avatar-option');
  
  const uploadBtn = document.getElementById('ep-upload-btn');
  const fileInput = document.getElementById('ep-avatar-file');
  const fileInfo = document.getElementById('ep-file-info');

  let selectedAvatarUrl = player.avatar_url;

  // Realtime Preview updates
  function updatePreview() {
    if (selectedAvatarUrl) {
      avatarPreview.innerHTML = `<img src="${selectedAvatarUrl}" style="width: 100%; height: 100%; object-fit: cover;" />`;
    } else {
      const val = inputGamertag.value.trim().toUpperCase() || '?';
      avatarPreview.innerText = val.charAt(0);
      avatarPreview.style.background = player.rank.bg;
    }
  }

  // Preset avatar click
  avatarOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      avatarOptions.forEach(o => {
        o.style.borderColor = 'var(--border)';
        o.style.boxShadow = 'none';
      });

      opt.style.borderColor = 'var(--spark)';
      opt.style.boxShadow = 'var(--sh-orange)';
      selectedAvatarUrl = opt.getAttribute('data-url');
      if (fileInfo) {
        fileInfo.textContent = 'Preset avatar selected';
      }
      updatePreview();
    });
  });

  // Custom File Upload trigger
  if (uploadBtn && fileInput) {
    uploadBtn.addEventListener('click', (e) => {
      e.preventDefault();
      fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        return;
      }

      if (file.size > 1.5 * 1024 * 1024) {
        alert('Please select an image smaller than 1.5 MB to ensure successful offline saving.');
        return;
      }

      if (fileInfo) {
        fileInfo.textContent = `Selected: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      }

      // Convert image file to Base64 data URL
      const reader = new FileReader();
      reader.onload = (event) => {
        selectedAvatarUrl = event.target.result;
        // Clear highlights on presets
        avatarOptions.forEach(o => {
          o.style.borderColor = 'var(--border)';
          o.style.boxShadow = 'none';
        });
        updatePreview();
      };
      reader.readAsDataURL(file);
    });
  }

  // Text input for Gamertag
  if (inputGamertag) {
    inputGamertag.addEventListener('input', () => {
      updatePreview();
    });
  }

  // Save action
  btnSave.addEventListener('click', () => {
    const newGamertag = inputGamertag ? inputGamertag.value.trim() : player.gamertag;
    const newAvatarUrl = selectedAvatarUrl;

    if (!newGamertag) {
      alert("Gamertag cannot be empty!");
      return;
    }

    const updates = {};
    const now = Date.now();

    // Check if Gamertag changed and needs timestamp update
    if (newGamertag !== player.gamertag) {
      updates.gamertag = newGamertag;
      localStorage.setItem('spark_last_gamertag_change_time', now.toString());
    }

    // Check if Avatar changed and needs timestamp update
    if (newAvatarUrl !== player.avatar_url) {
      updates.avatar_url = newAvatarUrl;
      localStorage.setItem('spark_last_avatar_change_time', now.toString());
    }

    // Save changes
    if (Object.keys(updates).length > 0) {
      updatePlayer(updates);
      import('../components/toast.js').then(({ showToast }) => {
        showToast("Profile Updated", "Changes saved successfully.", "success");
      });
    }

    window.location.hash = '/profile';
  });

  // Reset Cooldowns bypass
  const btnResetCooldowns = document.getElementById('btn-reset-cooldowns');
  if (btnResetCooldowns) {
    btnResetCooldowns.addEventListener('click', () => {
      localStorage.removeItem('spark_last_gamertag_change_time');
      localStorage.removeItem('spark_last_avatar_change_time');
      
      import('../components/toast.js').then(({ showToast }) => {
        showToast("Cooldowns Cleared", "Testing cooldown limits cleared.", "success");
      });

      window.dispatchEvent(new Event('hashchange'));
    });
  }

  // Reset all data logic
  const btnReset = document.getElementById('btn-reset-data');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      if (confirm("Are you sure you want to reset all prototype data? This will restore you as the Leader of Shadow Wolves and erase any custom clans you've created.")) {
        localStorage.clear();
        window.location.hash = '/home';
        window.location.reload();
      }
    });
  }
}
