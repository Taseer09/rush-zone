// ===================================================
// SPARK ES — Toast Notification System
// Sleek, glassmorphic in-app alerts
// ===================================================

/**
 * Shows a toast notification.
 * @param {string} title - The main title of the toast.
 * @param {string} message - The description message.
 * @param {string} type - 'success', 'error', 'info', or 'warning'.
 */
export function showToast(title, message, type = 'info') {
  // Map types to colors and icons
  const typeMap = {
    success: { color: 'var(--success)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>' },
    error: { color: 'var(--danger)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>' },
    warning: { color: 'var(--spark)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>' },
    info: { color: 'var(--accent)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>' },
  };

  const config = typeMap[type] || typeMap.info;

  // Create toast container if it doesn't exist
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerHTML = `
    <div class="toast-notification__icon" style="color: ${config.color};">
      ${config.icon}
    </div>
    <div class="toast-notification__content">
      <div class="toast-notification__title">${title}</div>
      ${message ? `<div class="toast-notification__message">${message}</div>` : ''}
    </div>
  `;

  // Add to container
  toastContainer.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('toast-notification--visible');
  });

  // Auto remove after 3.5 seconds
  setTimeout(() => {
    toast.classList.remove('toast-notification--visible');
    setTimeout(() => {
      toast.remove();
      // Clean up container if empty
      if (toastContainer.childNodes.length === 0) {
        toastContainer.remove();
      }
    }, 400); // Wait for exit animation
  }, 3500);
}
