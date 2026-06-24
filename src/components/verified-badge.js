// ===================================================
// SPARK ES — Verified "Flame Crown" Badge Component
// Unique animated verification badge for official accounts
// ===================================================

/**
 * Renders the animated Flame Crown verified badge.
 * @param {'sm'|'md'|'lg'} size - Badge size variant
 * @returns {string} HTML string
 */
export function renderVerifiedBadge(size = 'md') {
  const sizes = {
    sm: { badge: 16, icon: 10, ring: 20 },
    md: { badge: 22, icon: 14, ring: 28 },
    lg: { badge: 32, icon: 20, ring: 40 },
  };
  const s = sizes[size] || sizes.md;

  return `
    <span class="verified-badge verified-badge--${size}" title="Official SPARK ES Account" style="position: relative; display: inline-flex; align-items: center; justify-content: center; width: ${s.ring}px; height: ${s.ring}px; flex-shrink: 0;">
      <!-- Rotating spark ring -->
      <span class="verified-badge__ring" style="position: absolute; inset: 0; border-radius: 50%; border: 1.5px solid transparent; border-top-color: #FFD700; border-right-color: #FF6B2C; animation: verifiedRingSpin 3s linear infinite; opacity: 0.7;"></span>
      <!-- Pulsing glow -->
      <span class="verified-badge__glow" style="position: absolute; inset: -2px; border-radius: 50%; background: radial-gradient(circle, rgba(255,107,44,0.3) 0%, transparent 70%); animation: verifiedPulse 2s ease-in-out infinite;"></span>
      <!-- Shield body -->
      <span class="verified-badge__shield" style="position: relative; width: ${s.badge}px; height: ${s.badge}px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: linear-gradient(135deg, #FF6B2C 0%, #FFD700 100%); box-shadow: 0 0 8px rgba(255,107,44,0.5), 0 0 20px rgba(255,215,0,0.2);">
        <!-- Crown icon -->
        <svg width="${s.icon}" height="${s.icon}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 20H22V17H2V20Z" fill="#1A0B05"/>
          <path d="M5 17L2 7L7 10L12 4L17 10L22 7L19 17H5Z" fill="#1A0B05"/>
        </svg>
      </span>
    </span>
  `;
}

/**
 * Renders the 「OFFICIAL」 label for profile views.
 * @returns {string} HTML string
 */
export function renderOfficialLabel() {
  return `
    <span class="official-label" style="display: inline-flex; align-items: center; gap: 4px; font-size: 10px; font-weight: 900; letter-spacing: 2px; text-transform: uppercase; background: linear-gradient(90deg, #FF6B2C, #FFD700); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
      <span style="font-size: 8px; -webkit-text-fill-color: #FF6B2C; color: #FF6B2C;">🔥</span>
      「OFFICIAL」
      <span style="font-size: 8px; -webkit-text-fill-color: #FF6B2C; color: #FF6B2C;">🔥</span>
    </span>
  `;
}

/**
 * Renders a compact inline badge for use in post cards and feeds.
 * @returns {string} HTML string
 */
export function renderVerifiedBadgeInline() {
  return `
    <span class="verified-badge-inline" title="Official SPARK ES Account" style="display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 18px; border-radius: 50%; background: linear-gradient(135deg, #FF6B2C, #FFD700); box-shadow: 0 0 6px rgba(255,107,44,0.4); flex-shrink: 0; margin-left: 4px; vertical-align: middle; position: relative;">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 20H22V17H2V20Z" fill="#1A0B05"/>
        <path d="M5 17L2 7L7 10L12 4L17 10L22 7L19 17H5Z" fill="#1A0B05"/>
      </svg>
      <span class="verified-badge-inline__ring" style="position: absolute; inset: -2px; border-radius: 50%; border: 1px solid transparent; border-top-color: #FFD700; border-right-color: #FF6B2C; animation: verifiedRingSpin 3s linear infinite; opacity: 0.6;"></span>
    </span>
  `;
}
