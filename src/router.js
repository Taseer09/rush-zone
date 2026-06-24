// ===================================================
// SPARK ES — SPA Router
// Hash-based client-side routing with page transitions
// ===================================================

import { pageTransition, wait } from './utils/animate.js';

let currentRoute = null;
let pageContainer = null;
let routes = {};
let onNavigateCallback = null;

/**
 * Initialize the router with route definitions.
 */
export function initRouter(routeMap, container, onNavigate) {
  routes = routeMap;
  pageContainer = container;
  onNavigateCallback = onNavigate;

  // Listen for hash changes
  window.addEventListener('hashchange', handleRouteChange);

  // Handle initial route
  handleRouteChange();
}

/**
 * Navigate to a route programmatically.
 */
export function navigate(path) {
  window.location.hash = path;
}

/**
 * Get the current route name (without params).
 */
export function getCurrentRoute() {
  return currentRoute;
}

/**
 * Parse the current hash into route and params.
 */
function parseHash() {
  const hash = window.location.hash.slice(1) || '/home';
  const parts = hash.split('/').filter(Boolean);
  const route = parts[0] || 'home';
  const param = parts[1] || null;
  return { route, param };
}

/**
 * Handle route changes with page transitions.
 */
async function handleRouteChange() {
  const { route, param } = parseHash();

  if (!routes[route]) {
    window.location.hash = '/home';
    return;
  }

  const isFirstLoad = currentRoute === null;
  currentRoute = route;

  if (!isFirstLoad && pageContainer) {
    // Exit animation
    await pageTransition(pageContainer, 'out');
  }

  // Render new page
  const routeDef = routes[route];
  if (pageContainer) {
    pageContainer.innerHTML = routeDef.render(param);

    // Initialize page interactions immediately to prevent lagging click interactions
    if (routeDef.init) {
      routeDef.init(param);
    }

    // Entry animation
    if (!isFirstLoad) {
      await pageTransition(pageContainer, 'in');
    }
  }

  // Notify navbar of route change
  if (onNavigateCallback) {
    onNavigateCallback(route);
  }
}

/**
 * Check if a route is a main nav route.
 */
export function isMainRoute(route) {
  return ['home', 'compete', 'clans', 'community', 'wallet', 'profile'].includes(route);
}
