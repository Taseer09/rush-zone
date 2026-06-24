// ===================================================
// SPARK ES — Bottom Sheet Component
// iOS/Android style swipeable drawers
// ===================================================

/**
 * Opens a bottom sheet with the provided HTML content.
 * @param {string} contentHtml - The inner HTML of the sheet.
 */
export function openBottomSheet(contentHtml) {
  // Remove existing
  const existing = document.getElementById('bottom-sheet-overlay');
  if (existing) existing.remove();

  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'bottom-sheet-overlay';
  overlay.className = 'bottom-sheet-overlay';
  
  // Create sheet
  const sheet = document.createElement('div');
  sheet.className = 'bottom-sheet';
  sheet.innerHTML = `
    <div class="bottom-sheet__handle-wrapper">
      <div class="bottom-sheet__handle"></div>
    </div>
    <div class="bottom-sheet__content">
      ${contentHtml}
    </div>
  `;

  overlay.appendChild(sheet);
  document.body.appendChild(overlay);

  // Animate in
  requestAnimationFrame(() => {
    overlay.classList.add('bottom-sheet-overlay--visible');
    sheet.classList.add('bottom-sheet--visible');
  });

  // Close logic
  function closeSheet() {
    overlay.classList.remove('bottom-sheet-overlay--visible');
    sheet.classList.remove('bottom-sheet--visible');
    setTimeout(() => {
      overlay.remove();
    }, 400); // Wait for transition
  }

  // Close on overlay click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSheet();
  });

  // Optional: basic drag to close logic (simplified for demonstration)
  let startY = 0;
  let currentY = 0;
  const handleWrapper = sheet.querySelector('.bottom-sheet__handle-wrapper');
  
  handleWrapper.addEventListener('touchstart', (e) => {
    startY = e.touches[0].clientY;
  }, { passive: true });

  handleWrapper.addEventListener('touchmove', (e) => {
    currentY = e.touches[0].clientY;
    const dy = currentY - startY;
    if (dy > 0) {
      sheet.style.transform = `translateY(${dy}px)`;
      sheet.style.transition = 'none';
    }
  }, { passive: true });

  handleWrapper.addEventListener('touchend', () => {
    sheet.style.transition = '';
    const dy = currentY - startY;
    if (dy > 100) {
      closeSheet();
    } else {
      sheet.style.transform = '';
    }
  });

  // Expose close method to the returned object if the caller needs it
  return {
    close: closeSheet
  };
}
