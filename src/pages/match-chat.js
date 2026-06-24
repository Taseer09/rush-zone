// ===================================================
// SPARK ES — Match Result Verification Chat
// ===================================================

import { navigate } from '../router.js';

export function renderMatchChat(matchId = '1') {
  return `
    <div class="match-chat-page page" style="display: flex; flex-direction: column; height: 100vh; background: var(--bg);">
      
      <!-- Header -->
      <div class="header-sticky" style="display: flex; align-items: center; justify-content: space-between; padding: var(--s4) var(--s5); background: var(--bg-card); border-bottom: 1px solid var(--border); z-index: 10;">
        <button onclick="window.history.back()" style="background: none; border: none; color: var(--text); padding: 8px; cursor: pointer;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        </button>
        <div style="text-align: center; flex: 1;">
          <h1 style="font-family: var(--font-display); font-size: var(--fs-md); font-weight: 700; margin: 0;">Match Verification</h1>
          <span style="font-size: var(--fs-xs); color: var(--spark);">Admin Online</span>
        </div>
        <div style="width: 40px;"></div> <!-- Spacer -->
      </div>

      <!-- Chat History -->
      <div id="chat-history" style="flex: 1; overflow-y: auto; padding: var(--s5); display: flex; flex-direction: column; gap: var(--s4);">
        
        <!-- Admin Message -->
        <div style="display: flex; flex-direction: column; align-items: flex-start; max-width: 85%;">
          <span style="font-size: 10px; color: var(--text-3); margin-bottom: 4px; margin-left: 4px;">Admin • 10:42 AM</span>
          <div style="background: var(--bg-inset); padding: 12px 16px; border-radius: 16px; border-top-left-radius: 4px; font-size: var(--fs-sm); color: var(--text); line-height: 1.4; border: 1px solid var(--border);">
            Welcome to the verification chat for this match. Please upload your final match result screenshot here so we can verify the placements and distribute the FC prizes.
          </div>
        </div>

        <!-- User Message (Text) -->
        <div style="display: flex; flex-direction: column; align-items: flex-end; max-width: 85%; align-self: flex-end;">
          <span style="font-size: 10px; color: var(--text-3); margin-bottom: 4px; margin-right: 4px;">You • 11:05 AM</span>
          <div style="background: var(--spark); padding: 12px 16px; border-radius: 16px; border-top-right-radius: 4px; font-size: var(--fs-sm); color: white; line-height: 1.4;">
            Sure! Just a minute, uploading the screenshot now.
          </div>
        </div>

      </div>

      <!-- Upload Preview Area (Hidden by default) -->
      <div id="upload-preview-container" style="display: none; padding: var(--s4) var(--s5); background: var(--bg-card); border-top: 1px solid var(--border);">
        <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-inset); padding: 8px; border-radius: var(--r-md); border: 1px solid var(--spark);">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 40px; height: 40px; background: var(--bg); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--spark)" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            </div>
            <span style="font-size: var(--fs-xs); color: var(--text);">screenshot_result.png</span>
          </div>
          <button id="cancel-upload" style="background: none; border: none; color: var(--red); padding: 4px; cursor: pointer;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      </div>

      <!-- Input Area -->
      <div style="padding: var(--s4) var(--s5); padding-bottom: calc(var(--s4) + env(safe-area-inset-bottom, 20px)); background: var(--bg-card); border-top: 1px solid var(--border); display: flex; align-items: center; gap: var(--s3);">
        
        <button id="upload-btn" style="background: var(--bg-inset); border: 1px solid var(--border); width: 44px; height: 44px; border-radius: var(--r-full); display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--text); transition: background 0.2s;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
        </button>
        
        <!-- Hidden File Input -->
        <input type="file" id="file-upload" accept="image/*" style="display: none;" />

        <input type="text" id="chat-input" placeholder="Type a message..." style="flex: 1; padding: 12px 16px; border-radius: var(--r-full); background: var(--bg-inset); border: 1px solid var(--border); color: var(--text); outline: none; font-size: var(--fs-sm);" />
        
        <button id="send-btn" style="background: var(--spark); border: none; width: 44px; height: 44px; border-radius: var(--r-full); display: flex; align-items: center; justify-content: center; cursor: pointer; color: white; transition: transform 0.2s;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </div>

    </div>
  `;
}

export function initMatchChat() {
  const uploadBtn = document.getElementById('upload-btn');
  const fileInput = document.getElementById('file-upload');
  const sendBtn = document.getElementById('send-btn');
  const chatInput = document.getElementById('chat-input');
  const chatHistory = document.getElementById('chat-history');
  
  const uploadPreviewContainer = document.getElementById('upload-preview-container');
  const cancelUploadBtn = document.getElementById('cancel-upload');

  let hasPendingUpload = false;

  // Scroll to bottom initially
  chatHistory.scrollTop = chatHistory.scrollHeight;

  // Open file picker
  if (uploadBtn && fileInput) {
    uploadBtn.addEventListener('click', () => {
      fileInput.click();
    });
  }

  // Handle file selection
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        hasPendingUpload = true;
        uploadPreviewContainer.style.display = 'block';
      }
    });
  }

  // Cancel upload
  if (cancelUploadBtn) {
    cancelUploadBtn.addEventListener('click', () => {
      hasPendingUpload = false;
      fileInput.value = '';
      uploadPreviewContainer.style.display = 'none';
    });
  }

  // Send message
  if (sendBtn) {
    sendBtn.addEventListener('click', sendMessage);
  }

  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });
  }

  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text && !hasPendingUpload) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let messageHTML = '';

    if (hasPendingUpload) {
      // Create Image Message
      messageHTML = `
        <div style="display: flex; flex-direction: column; align-items: flex-end; max-width: 85%; align-self: flex-end;">
          <span style="font-size: 10px; color: var(--text-3); margin-bottom: 4px; margin-right: 4px;">You • ${time}</span>
          <div style="background: var(--spark); padding: 4px; border-radius: 16px; border-top-right-radius: 4px; border: 1px solid var(--spark);">
            <div style="width: 100%; height: 140px; background: #000; border-radius: 12px; display: flex; align-items: center; justify-content: center; overflow: hidden; position: relative;">
               <!-- Mock Image Placeholder -->
               <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400&h=300" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.8;" />
               <div style="position: absolute; bottom: 8px; right: 8px; background: rgba(0,0,0,0.6); padding: 4px 8px; border-radius: 12px; font-size: 10px; color: white;">Uploaded</div>
            </div>
            ${text ? `<div style="padding: 8px 12px; font-size: var(--fs-sm); color: white;">${text}</div>` : ''}
          </div>
        </div>
      `;
      
      // Reset upload state
      hasPendingUpload = false;
      fileInput.value = '';
      uploadPreviewContainer.style.display = 'none';
    } else {
      // Create Text Message
      messageHTML = `
        <div style="display: flex; flex-direction: column; align-items: flex-end; max-width: 85%; align-self: flex-end;">
          <span style="font-size: 10px; color: var(--text-3); margin-bottom: 4px; margin-right: 4px;">You • ${time}</span>
          <div style="background: var(--spark); padding: 12px 16px; border-radius: 16px; border-top-right-radius: 4px; font-size: var(--fs-sm); color: white; line-height: 1.4;">
            ${text}
          </div>
        </div>
      `;
    }

    chatHistory.insertAdjacentHTML('beforeend', messageHTML);
    chatInput.value = '';
    
    // Animate button
    sendBtn.style.transform = 'scale(0.9)';
    setTimeout(() => { sendBtn.style.transform = 'scale(1)'; }, 150);

    // Scroll to bottom
    chatHistory.scrollTop = chatHistory.scrollHeight;

    // Simulate Admin Reply if an image was uploaded
    if (messageHTML.includes('<img')) {
      setTimeout(() => {
        const adminReply = `
          <div style="display: flex; flex-direction: column; align-items: flex-start; max-width: 85%;">
            <span style="font-size: 10px; color: var(--text-3); margin-bottom: 4px; margin-left: 4px;">Admin • Just now</span>
            <div style="background: var(--bg-inset); padding: 12px 16px; border-radius: 16px; border-top-left-radius: 4px; font-size: var(--fs-sm); color: var(--text); line-height: 1.4; border: 1px solid var(--border);">
              Screenshot received. We are verifying the results and will distribute the FC to your wallet shortly!
            </div>
          </div>
        `;
        chatHistory.insertAdjacentHTML('beforeend', adminReply);
        chatHistory.scrollTop = chatHistory.scrollHeight;
      }, 2000);
    }
  }
}
