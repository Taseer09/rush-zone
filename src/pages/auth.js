// ===================================================
// Rush Zone — Auth Page (Login / Register)
// ===================================================

import { navigate } from '../router.js';

export function renderAuthPage() {
  return `
    <style>
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
      .animate-spin {
        animation: spin 1s linear infinite;
      }
    </style>
    <div class="auth-page page" style="display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 100vh; padding: var(--s5); background: var(--bg); position: relative; overflow-y: auto;">
      
      <!-- Ambient background element -->
      <div style="position: absolute; top: -100px; left: -100px; width: 300px; height: 300px; background: var(--spark); border-radius: 50%; filter: blur(100px); opacity: 0.15; z-index: 1;"></div>
      <div style="position: absolute; bottom: -100px; right: -100px; width: 300px; height: 300px; background: var(--blue); border-radius: 50%; filter: blur(100px); opacity: 0.15; z-index: 1;"></div>
      
      <div style="text-align: center; margin-bottom: var(--s6); margin-top: var(--s8); z-index: 10;">
        <h1 style="font-family: var(--font-display); font-size: 32px; font-weight: 900; margin: 0; background: linear-gradient(135deg, var(--spark), #ff3b00); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">RUSH ZONE</h1>
        <p style="color: var(--text-2); font-size: var(--fs-sm); margin-top: var(--s2);">The Ultimate Esports Arena</p>
      </div>

      <div class="card card--premium" style="width: 100%; max-width: 400px; padding: var(--s6); z-index: 10; margin-bottom: var(--s8);">
        
        <!-- ================= LOGIN FORM ================= -->
        <div id="login-view">
          <h2 style="font-family: var(--font-display); font-size: var(--fs-lg); margin-bottom: var(--s5); text-align: center;">Welcome Back</h2>
          <form id="auth-form" onsubmit="event.preventDefault();">
            <div class="form-group">
              <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2); text-transform: uppercase; letter-spacing: 1px;">Email / Gamertag</label>
              <input type="text" id="auth-email" class="form-input" placeholder="Enter your email" required style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none; transition: border 0.3s;" onfocus="this.style.borderColor='var(--spark)'" onblur="this.style.borderColor='var(--border)'" />
            </div>

            <div class="form-group" style="margin-bottom: var(--s6);">
              <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2); text-transform: uppercase; letter-spacing: 1px;">Password</label>
              <input type="password" id="auth-pass" class="form-input" placeholder="••••••••" required style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none; transition: border 0.3s;" onfocus="this.style.borderColor='var(--spark)'" onblur="this.style.borderColor='var(--border)'" />
              <div style="text-align: right; margin-top: var(--s2);">
                <a href="#" style="color: var(--spark); font-size: var(--fs-xs); text-decoration: none;">Forgot Password?</a>
              </div>
            </div>

            <button type="submit" id="login-btn" style="width: 100%; padding: 16px; background: var(--spark); color: white; border: none; border-radius: var(--r-md); font-family: var(--font-display); font-weight: 700; font-size: var(--fs-sm); cursor: pointer; text-transform: uppercase; letter-spacing: 1px; transition: transform 0.2s, background 0.2s;">
              Login & Play
            </button>

            <div style="display: flex; align-items: center; margin: var(--s4) 0; color: var(--text-3); font-size: var(--fs-xs);">
              <div style="flex: 1; height: 1px; background: var(--border);"></div>
              <span style="padding: 0 var(--s3); text-transform: uppercase; letter-spacing: 1px;">OR</span>
              <div style="flex: 1; height: 1px; background: var(--border);"></div>
            </div>

            <button type="button" id="google-login-btn" style="width: 100%; padding: 14px; background: var(--bg-inset); color: var(--text); border: 1px solid var(--border); border-radius: var(--r-md); font-family: var(--font-display); font-weight: 700; font-size: var(--fs-sm); cursor: pointer; text-transform: uppercase; letter-spacing: 1px; display: flex; align-items: center; justify-content: center; gap: var(--s3); transition: background 0.2s, border-color 0.2s;" onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background='var(--bg-inset)'">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              Sign in with Google
            </button>
          </form>

          <div style="margin-top: var(--s5); text-align: center; color: var(--text-3); font-size: var(--fs-xs);">
            Don't have an account? <a href="#" id="go-to-register" style="color: var(--spark); text-decoration: none; font-weight: 700;">Sign up</a>
          </div>
        </div>

        <!-- ================= REGISTER FORM ================= -->
        <div id="register-view" style="display: none;">
          <h2 style="font-family: var(--font-display); font-size: var(--fs-lg); margin-bottom: var(--s5); text-align: center;">Create Account</h2>
          <form id="register-form" onsubmit="event.preventDefault();">
            
            <div class="form-group" style="margin-bottom: var(--s4);">
              <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2); text-transform: uppercase; letter-spacing: 1px;">Gamertag</label>
              <input type="text" id="reg-gamertag" class="form-input" placeholder="e.g. PHANTOM" required style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none; transition: border 0.3s;" onfocus="this.style.borderColor='var(--spark)'" onblur="this.style.borderColor='var(--border)'" />
            </div>
            
            <div class="form-group" style="margin-bottom: var(--s4);">
              <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2); text-transform: uppercase; letter-spacing: 1px;">Date of Birth</label>
              <input type="date" id="reg-dob" class="form-input" required style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none; transition: border 0.3s;" onfocus="this.style.borderColor='var(--spark)'" onblur="this.style.borderColor='var(--border)'" />
            </div>

            <div class="form-group" style="margin-bottom: var(--s4);">
              <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2); text-transform: uppercase; letter-spacing: 1px;">Email Address</label>
              <input type="email" id="reg-email" class="form-input" placeholder="you@email.com" required style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none; transition: border 0.3s;" onfocus="this.style.borderColor='var(--spark)'" onblur="this.style.borderColor='var(--border)'" />
            </div>

            <div class="form-group" style="margin-bottom: var(--s6);">
              <label class="form-label" style="display: block; margin-bottom: var(--s2); font-size: var(--fs-xs); color: var(--text-2); text-transform: uppercase; letter-spacing: 1px;">Password</label>
              <input type="password" id="reg-pass" class="form-input" placeholder="Create a secure password" required style="width: 100%; padding: 14px; border-radius: var(--r-md); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none; transition: border 0.3s;" onfocus="this.style.borderColor='var(--spark)'" onblur="this.style.borderColor='var(--border)'" />
            </div>

            <button type="submit" id="register-btn" style="width: 100%; padding: 16px; background: var(--spark); color: white; border: none; border-radius: var(--r-md); font-family: var(--font-display); font-weight: 700; font-size: var(--fs-sm); cursor: pointer; text-transform: uppercase; letter-spacing: 1px; transition: transform 0.2s, background 0.2s;">
              Create Account
            </button>
          </form>

          <div style="margin-top: var(--s5); text-align: center; color: var(--text-3); font-size: var(--fs-xs);">
            Already have an account? <a href="#" id="go-to-login" style="color: var(--spark); text-decoration: none; font-weight: 700;">Login</a>
          </div>
        </div>

      </div>
    </div>
  `;
}

// Helpers for unique user IDs
function generateUniqueId(existingUsers) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let isUnique = false;
  let newId = '';
  
  while (!isUnique) {
    let randStr = '';
    for (let i = 0; i < 6; i++) {
      randStr += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    newId = `usr_${randStr}`;
    
    const duplicate = existingUsers.some(u => u.id === newId) || newId === 'usr_phantom';
    if (!duplicate) {
      isUnique = true;
    }
  }
  return newId;
}

function generateUniqueUid(existingUsers) {
  let isUnique = false;
  let newUid = '';
  
  while (!isUnique) {
    let randNumStr = '';
    for (let i = 0; i < 8; i++) {
      if (i === 0) {
        randNumStr += Math.floor(Math.random() * 9) + 1; // 1-9
      } else {
        randNumStr += Math.floor(Math.random() * 10); // 0-9
      }
    }
    newUid = randNumStr;
    
    const duplicate = existingUsers.some(u => u.uid === newUid) || 
                      newUid === '28471930' || 
                      newUid === '99999999' || 
                      newUid === '99999998';
                      
    if (!duplicate) {
      isUnique = true;
    }
  }
  return newUid;
}

export function initAuthPage() {
  const loginForm = document.getElementById('auth-form');
  const loginBtn = document.getElementById('login-btn');
  
  const registerForm = document.getElementById('register-form');
  const registerBtn = document.getElementById('register-btn');
  
  const loginView = document.getElementById('login-view');
  const registerView = document.getElementById('register-view');
  
  const goToRegister = document.getElementById('go-to-register');
  const goToLogin = document.getElementById('go-to-login');

  // Toggle views
  if (goToRegister && goToLogin) {
    goToRegister.addEventListener('click', (e) => {
      e.preventDefault();
      loginView.style.display = 'none';
      registerView.style.display = 'block';
    });

    goToLogin.addEventListener('click', (e) => {
      e.preventDefault();
      registerView.style.display = 'none';
      loginView.style.display = 'block';
    });
  }

  // Handle Login
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputVal = document.getElementById('auth-email').value.trim();
      const pass = document.getElementById('auth-pass').value;

      if (inputVal && pass) {
        loginBtn.textContent = 'Authenticating...';
        loginBtn.style.opacity = '0.8';
        
        setTimeout(() => {
          let users = [];
          try {
            users = JSON.parse(localStorage.getItem('spark_users') || '[]');
          } catch(err) {
            console.error(err);
          }

          // Case-insensitive match on Gamertag or Email
          const matchedUser = users.find(u => 
            u.gamertag.toLowerCase() === inputVal.toLowerCase() || 
            u.email.toLowerCase() === inputVal.toLowerCase()
          );

          if (matchedUser) {
            if (matchedUser.password === pass) {
              localStorage.setItem('spark_logged_in', 'true');
              localStorage.setItem('spark_player_id', matchedUser.id);
              localStorage.setItem('spark_player_uid', matchedUser.uid);
              localStorage.setItem('spark_player_gamertag', matchedUser.gamertag);
              localStorage.setItem('spark_player_avatar_url', matchedUser.avatar_url || '');
              localStorage.setItem('spark_player_mmr', (matchedUser.mmr || 1000).toString());
              localStorage.setItem('spark_player_level', (matchedUser.level || 1).toString());
              localStorage.setItem('spark_player_fc', (matchedUser.fc || 1000).toString());
              if (matchedUser.clan) {
                localStorage.setItem('spark_player_clan', JSON.stringify(matchedUser.clan));
              } else {
                localStorage.removeItem('spark_player_clan');
              }

              import('../components/toast.js').then(({ showToast }) => {
                showToast("Welcome Back!", `Logged in as ${matchedUser.gamertag}`, "success");
              });

              setTimeout(() => {
                window.location.href = '#/home';
                window.location.reload();
              }, 400);
              return;
            } else {
              loginBtn.textContent = 'Login & Play';
              loginBtn.style.opacity = '1';
              import('../components/toast.js').then(({ showToast }) => {
                showToast("Login Failed", "Incorrect password. Please try again.", "warning");
              });
              return;
            }
          }

          // Fallback to static default PHANTOM
          if (inputVal.toLowerCase() === 'phantom' || inputVal.toLowerCase() === 'you@email.com') {
            localStorage.setItem('spark_logged_in', 'true');
            localStorage.setItem('spark_player_id', 'usr_phantom');
            localStorage.setItem('spark_player_uid', '28471930');
            localStorage.setItem('spark_player_gamertag', 'PHANTOM');
            localStorage.setItem('spark_player_avatar_url', '');
            localStorage.setItem('spark_player_mmr', '2150');
            localStorage.setItem('spark_player_level', '42');
            localStorage.setItem('spark_player_fc', '14500');
            localStorage.removeItem('spark_player_clan');

            import('../components/toast.js').then(({ showToast }) => {
              showToast("Logged in as PHANTOM", "Welcome back!", "success");
            });

            setTimeout(() => {
              window.location.href = '#/home';
              window.location.reload();
            }, 400);
            return;
          }

          loginBtn.textContent = 'Login & Play';
          loginBtn.style.opacity = '1';
          import('../components/toast.js').then(({ showToast }) => {
            showToast("User Not Found", "No account registered with that gamertag or email.", "warning");
          });
        }, 800);
      }
    });
  }

  // Handle Registration
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const gt = document.getElementById('reg-gamertag').value.trim();
      const dob = document.getElementById('reg-dob').value;
      const email = document.getElementById('reg-email').value.trim();
      const pass = document.getElementById('reg-pass').value;

      if (gt && dob && email && pass) {
        registerBtn.textContent = 'Creating Account...';
        registerBtn.style.opacity = '0.8';
        
        setTimeout(() => {
          let users = [];
          try {
            users = JSON.parse(localStorage.getItem('spark_users') || '[]');
          } catch(err) {
            console.error(err);
          }

          // Check if Gamertag or Email already exists
          const exists = users.some(u => 
            u.gamertag.toLowerCase() === gt.toLowerCase() ||
            u.email.toLowerCase() === email.toLowerCase()
          ) || gt.toLowerCase() === 'phantom';

          if (exists) {
            registerBtn.textContent = 'Create Account';
            registerBtn.style.opacity = '1';
            import('../components/toast.js').then(({ showToast }) => {
              showToast("Registration Failed", "Gamertag or Email is already registered.", "warning");
            });
            return;
          }

          // Auto-generate unique ID & UID
          const newId = generateUniqueId(users);
          const newUid = generateUniqueUid(users);

          // Create new user object
          const newUser = {
            id: newId,
            uid: newUid,
            gamertag: gt,
            email: email.toLowerCase(),
            password: pass,
            dob: dob,
            avatar_url: "",
            mmr: 1000,
            level: 1,
            fc: 1000,
            clan: null
          };

          // Save user to simulated DB
          users.push(newUser);
          localStorage.setItem('spark_users', JSON.stringify(users));

          // Set active user session keys
          localStorage.setItem('spark_logged_in', 'true');
          localStorage.setItem('spark_player_id', newId);
          localStorage.setItem('spark_player_uid', newUid);
          localStorage.setItem('spark_player_gamertag', gt);
          localStorage.setItem('spark_player_avatar_url', '');
          localStorage.setItem('spark_player_mmr', '1000');
          localStorage.setItem('spark_player_level', '1');
          localStorage.setItem('spark_player_fc', '1000');
          localStorage.removeItem('spark_player_clan');

          import('../components/toast.js').then(({ showToast }) => {
            showToast("Registered Successfully", `Welcome, ${gt}! Your unique UID is ${newUid}`, "success");
          });

          setTimeout(() => {
            window.location.href = '#/home';
            window.location.reload();
          }, 600);
        }, 1000);
      }
    });
  }

  // Handle Google Login
  const googleBtn = document.getElementById('google-login-btn');
  if (googleBtn) {
    googleBtn.addEventListener('click', () => {
      googleBtn.innerHTML = `
        <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="animation: spin 1s linear infinite; margin-right: 8px;">
          <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.2)"></circle>
          <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor"></path>
        </svg>
        Connecting Google...
      `;
      googleBtn.style.opacity = '0.8';
      googleBtn.disabled = true;

      setTimeout(() => {
        // Mock Google Account Authentication
        localStorage.setItem('spark_logged_in', 'true');
        localStorage.setItem('spark_player_id', 'usr_google');
        localStorage.setItem('spark_player_uid', '77391024');
        localStorage.setItem('spark_player_gamertag', 'G_PLAYER');
        localStorage.setItem('spark_player_avatar_url', '');
        localStorage.setItem('spark_player_mmr', '1000');
        localStorage.setItem('spark_player_level', '1');
        localStorage.setItem('spark_player_fc', '1000');
        localStorage.removeItem('spark_player_clan');

        // Add to spark_users database if not present
        let users = [];
        try {
          users = JSON.parse(localStorage.getItem('spark_users') || '[]');
        } catch(err) {
          console.error(err);
        }
        if (!users.some(u => u.email === 'google.user@gmail.com')) {
          users.push({
            id: 'usr_google',
            uid: '77391024',
            gamertag: 'G_PLAYER',
            email: 'google.user@gmail.com',
            password: 'google-oauth-token',
            dob: '2000-01-01',
            avatar_url: '',
            mmr: 1000,
            level: 1,
            fc: 1000,
            clan: null
          });
          localStorage.setItem('spark_users', JSON.stringify(users));
        }

        import('../components/toast.js').then(({ showToast }) => {
          showToast("Google Sign-In", "Successfully authenticated with Google!", "success");
        });

        setTimeout(() => {
          window.location.href = '#/home';
          window.location.reload();
        }, 500);
      }, 1200);
    });
  }
}
