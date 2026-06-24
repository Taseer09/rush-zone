export function renderPostSkeleton() {
  return `
    <div class="post-card" style="pointer-events: none;">
      <div class="post-header">
        <div class="skeleton-shimmer" style="width: 40px; height: 40px; border-radius: 50%;"></div>
        <div class="post-meta" style="flex: 1; margin-left: 12px;">
          <div class="skeleton-shimmer" style="width: 120px; height: 16px; border-radius: 4px; margin-bottom: 8px;"></div>
          <div class="skeleton-shimmer" style="width: 80px; height: 12px; border-radius: 4px;"></div>
        </div>
      </div>
      <div class="post-content">
        <div class="skeleton-shimmer" style="width: 100%; height: 14px; border-radius: 4px; margin-bottom: 8px;"></div>
        <div class="skeleton-shimmer" style="width: 90%; height: 14px; border-radius: 4px; margin-bottom: 8px;"></div>
        <div class="skeleton-shimmer" style="width: 60%; height: 14px; border-radius: 4px;"></div>
      </div>
      <div class="skeleton-shimmer" style="width: 100%; height: 200px; border-radius: var(--r-md); margin-top: 16px;"></div>
    </div>
  `;
}

export function renderTournamentSkeleton() {
  return `
    <div class="tournament-card" style="pointer-events: none; height: 140px; display: flex; flex-direction: column; justify-content: flex-end; padding: 16px;">
      <div class="skeleton-shimmer" style="width: 60px; height: 20px; border-radius: 12px; margin-bottom: auto;"></div>
      <div class="skeleton-shimmer" style="width: 80%; height: 20px; border-radius: 4px; margin-bottom: 8px;"></div>
      <div style="display: flex; gap: 8px;">
        <div class="skeleton-shimmer" style="width: 40px; height: 14px; border-radius: 4px;"></div>
        <div class="skeleton-shimmer" style="width: 40px; height: 14px; border-radius: 4px;"></div>
      </div>
    </div>
  `;
}
