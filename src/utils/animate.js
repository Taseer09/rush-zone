// ===================================================
// SPARK ES — Animation Utilities
// Premium motion design helpers
// ===================================================

/**
 * Stagger-animate children of a container element.
 * Each child fades in and slides up with a delay.
 */
export function staggerChildren(container, { delay = 40, duration = 400, distance = 16 } = {}) {
  if (!container) return;
  const children = container.children;
  for (let i = 0; i < children.length; i++) {
    const child = children[i];
    child.style.opacity = '0';
    child.style.transform = `translateY(${distance}px)`;
    child.style.transition = `opacity ${duration}ms cubic-bezier(0.4, 0, 0.2, 1), transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    setTimeout(() => {
      child.style.opacity = '1';
      child.style.transform = 'translateY(0)';
    }, i * delay + 50);
  }
}

/**
 * Observe elements and animate them when they enter the viewport.
 */
export function observeIntersection(selector, { threshold = 0.1, rootMargin = '0px 0px -40px 0px' } = {}) {
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold, rootMargin });

  elements.forEach((el) => {
    el.classList.add('observe');
    el.style.opacity = '0';
    el.style.transform = 'translateY(12px)';
    el.style.transition = 'opacity 0.4s cubic-bezier(0.4,0,0.2,1), transform 0.4s cubic-bezier(0.4,0,0.2,1)';
    observer.observe(el);
  });

  // Return cleanup function
  return () => {
    elements.forEach((el) => observer.unobserve(el));
    observer.disconnect();
  };
}

/**
 * Add ripple effect to an element on click/tap.
 */
export function addRipple(element) {
  if (!element) return;
  element.addEventListener('click', (e) => {
    const rect = element.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    element.classList.add('ripple-container');
    element.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
}

/**
 * Animate a number counting up from 0 to target.
 */
export function animateCounter(element, target, { duration = 800, prefix = '', suffix = '' } = {}) {
  if (!element) return;
  const start = performance.now();
  const startVal = 0;

  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startVal + (target - startVal) * easedProgress);
    element.textContent = `${prefix}${current.toLocaleString('en-US')}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

/**
 * Animate a number counting up with a rolling odometer effect.
 */
export function odometerCounter(element, target) {
  if (!element) return;
  const targetStr = target.toLocaleString('en-US');
  element.innerHTML = '';
  
  // Create wrapper for each character
  for (let i = 0; i < targetStr.length; i++) {
    const char = targetStr[i];
    const span = document.createElement('span');
    span.className = 'odometer-digit';
    
    if (isNaN(parseInt(char))) {
      // Comma or other symbol
      span.textContent = char;
      element.appendChild(span);
    } else {
      // Digit: animate from 0 to target digit
      span.style.display = 'inline-block';
      span.style.transform = 'translateY(100%)';
      span.style.opacity = '0';
      span.textContent = char;
      element.appendChild(span);
      
      setTimeout(() => {
        span.style.transform = 'translateY(0)';
        span.style.opacity = '1';
      }, 50 + (i * 30)); // stagger from left to right
    }
  }
}

/**
 * Create a spring-like page transition effect.
 */
export function pageTransition(container, direction = 'in') {
  if (!container) return Promise.resolve();

  return new Promise((resolve) => {
    if (direction === 'in') {
      container.style.opacity = '0';
      container.style.transform = 'translateY(8px)';
      requestAnimationFrame(() => {
        container.style.transition = 'opacity 0.35s cubic-bezier(0,0,0.2,1), transform 0.35s cubic-bezier(0,0,0.2,1)';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
        setTimeout(() => {
          container.style.transform = '';
          resolve();
        }, 350);
      });
    } else {
      container.style.transition = 'opacity 0.2s cubic-bezier(0.4,0,1,1), transform 0.2s cubic-bezier(0.4,0,1,1)';
      container.style.opacity = '0';
      container.style.transform = 'translateY(-4px)';
      setTimeout(resolve, 200);
    }
  });
}

/**
 * Add hover elevation effect (desktop).
 */
export function addHoverElevation(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    el.addEventListener('mouseenter', () => {
      el.style.transform = 'translateY(-2px)';
      el.style.transition = 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease';
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translateY(0)';
    });
  });
}

/**
 * Wait for a specified duration.
 */
export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
