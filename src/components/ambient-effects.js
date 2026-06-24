// ===================================================
// SPARK ES — Ambient Effects
// Premium cinematic particle background
// ===================================================

export function initAmbientEffects() {
  const canvas = document.createElement('canvas');
  canvas.id = 'ambient-canvas';
  
  // Style canvas to sit behind everything but inside the app container
  Object.assign(canvas.style, {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '0',
    opacity: '0.6'
  });
  
  const appContainer = document.getElementById('app');
  if (appContainer) {
    appContainer.insertBefore(canvas, appContainer.firstChild);
  } else {
    document.body.appendChild(canvas);
  }
  
  const ctx = canvas.getContext('2d');
  let width = appContainer ? appContainer.clientWidth : window.innerWidth;
  let height = appContainer ? appContainer.clientHeight : window.innerHeight;
  
  function resize() {
    width = appContainer ? appContainer.clientWidth : window.innerWidth;
    height = appContainer ? appContainer.clientHeight : window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }
  
  window.addEventListener('resize', resize);
  resize();
  
  // Pointer tracking for interactivity
  let pointerX = -1000;
  let pointerY = -1000;
  let isPointerActive = false;

  window.addEventListener('mousemove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    isPointerActive = true;
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      pointerX = e.touches[0].clientX;
      pointerY = e.touches[0].clientY;
      isPointerActive = true;
    }
  });

  window.addEventListener('touchend', () => {
    isPointerActive = false;
  });
  window.addEventListener('mouseleave', () => {
    isPointerActive = false;
  });

  // Particle system
  const particles = [];
  const PARTICLE_COUNT = 45; // Slightly increased count for better interaction
  
  class Particle {
    constructor() {
      this.reset(true);
    }
    
    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -20;
      this.size = Math.random() * 2 + 0.5;
      
      // Slow downward movement with slight drift
      this.baseVy = Math.random() * 0.4 + 0.2;
      this.baseVx = (Math.random() - 0.5) * 0.2;
      this.vy = this.baseVy;
      this.vx = this.baseVx;
      
      // Soft orange/gold colors
      this.hue = 20 + Math.random() * 20; // 20-40 (orange to gold)
      this.alpha = 0;
      this.targetAlpha = Math.random() * 0.5 + 0.1;
      
      // Glow pulse
      this.pulseSpeed = Math.random() * 0.02 + 0.005;
      this.pulseAngle = Math.random() * Math.PI * 2;
    }
    
    update() {
      // Apply pointer physics
      if (isPointerActive) {
        const dx = this.x - pointerX;
        const dy = this.y - pointerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 120) {
          const force = (120 - dist) / 120;
          this.vx += (dx / dist) * force * 0.8;
          this.vy += (dy / dist) * force * 0.8;
        }
      }

      // Add friction to smoothly return to base velocity
      this.vx += (this.baseVx - this.vx) * 0.05;
      this.vy += (this.baseVy - this.vy) * 0.05;

      this.y += this.vy;
      this.x += this.vx;
      this.pulseAngle += this.pulseSpeed;
      
      // Fade in at top, fade out at bottom
      if (this.y < height * 0.1) {
        this.alpha += 0.01;
      } else if (this.y > height * 0.8) {
        this.alpha -= 0.005;
      } else {
        // Pulse in middle
        const pulse = Math.sin(this.pulseAngle) * 0.2;
        this.alpha = this.targetAlpha + pulse;
      }
      
      if (this.alpha < 0) this.alpha = 0;
      
      if (this.y > height + 20 || this.alpha <= 0 && this.y > height * 0.8) {
        this.reset();
      }
    }
    
    draw() {
      if (this.alpha <= 0) return;
      
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      
      // Theme check for brightness
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const lightness = isDark ? 60 : 50;
      
      ctx.fillStyle = `hsla(${this.hue}, 100%, ${lightness}%, ${this.alpha})`;
      
      if (isDark) {
        ctx.shadowBlur = this.size * 3;
        ctx.shadowColor = `hsla(${this.hue}, 100%, 60%, ${this.alpha})`;
      } else {
        ctx.shadowBlur = 0;
      }
      
      ctx.fill();
    }
  }
  
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }
  
  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    for (const p of particles) {
      p.update();
      p.draw();
    }
    
    requestAnimationFrame(animate);
  }
  
  animate();
}
