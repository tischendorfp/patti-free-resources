(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Animation settings
  const distance = 65;
  const duration = 1500;
  const drift = 0.5;
  const rotation = 5;
  document.querySelectorAll('[data-trail="true"]').forEach((trail) => {
    if (trail.dataset.trailInitialized) return;
    const images = [...trail.querySelectorAll('[data-trail-image="true"]')];
    if (!images.length) return;
    trail.dataset.trailInitialized = 'true';
    const animations = new Map();
    let index = 0;
    let last = null;
    let pointer = null;
    let frame = null;
    images.forEach((image) => {
      image.style.opacity = '0';
    });
    function reset() {
      last = null;
      pointer = null;
      if (frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
    }
    function render() {
      frame = null;
      if (!pointer || reducedMotion.matches) return;
      const rect = trail.getBoundingClientRect();
      const x = pointer.x - rect.left;
      const y = pointer.y - rect.top;
      const dx = last ? x - last.x : 0;
      const dy = last ? y - last.y : 0;
      const movement = Math.hypot(dx, dy);
      if (last && movement < distance) return;
      let image;
      // Skip unloaded or unavailable images
      for (let i = 0; i < images.length; i++) {
        const candidate = images[index];
        index = (index + 1) % images.length;
        if (candidate.complete && candidate.naturalWidth > 0) {
          image = candidate;
          break;
        }
      }
      if (!image) return;
      last = { x, y };
      // Reuse the existing image pool
      animations.get(image)?.cancel();
      // Keep stacking order within the image pool
      images.forEach((item) => {
        item.style.zIndex = Math.max(0, (Number(item.style.zIndex) || 0) - 1);
      });
      image.style.zIndex = images.length;
      const angle = Math.max(-rotation, Math.min(rotation, dx * 0.1));
      const offsetX = movement ? (dx / movement) * distance * drift : 0;
      const offsetY = movement ? (dy / movement) * distance * drift : 0;
      const transform = (px, py, scale, rotate) =>
        `translate3d(${px}px, ${py}px, 0)
       translate(-50%, -50%)
       rotate(${rotate}deg)
       scale(${scale})`;
      const animation = image.animate(
        [
          {
            opacity: 0,
            transform: transform(x, y, 0.85, angle),
          },
          {
            opacity: 1,
            transform: transform(x, y, 1, angle),
            offset: 0.15,
          },
          {
            opacity: 1,
            transform: transform(x + offsetX * 0.5, y + offsetY * 0.5, 1, angle),
            offset: 0.4,
          },
          {
            opacity: 0,
            transform: transform(x + offsetX, y + offsetY + 25, 0.9, angle * 1.5),
          },
        ],
        {
          duration,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
      );
      animations.set(image, animation);
      animation.onfinish = () => {
        if (animations.get(image) === animation) {
          animations.delete(image);
        }
      };
    }
    function move(event) {
      if (reducedMotion.matches || event.pointerType !== 'mouse') return;
      pointer = {
        x: event.clientX,
        y: event.clientY,
      };
      if (frame === null) {
        frame = requestAnimationFrame(render);
      }
    }
    trail.addEventListener('pointermove', move, { passive: true });
    trail.addEventListener('pointerleave', reset);
    trail.addEventListener('pointercancel', reset);
    reducedMotion.addEventListener('change', () => {
      reset();
      if (reducedMotion.matches) {
        animations.forEach((animation) => animation.cancel());
        animations.clear();
      }
    });
  });
})();
