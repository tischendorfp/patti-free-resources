
  (() => {
    'use strict';
    const itemSelector = '[data-perspective-item="true"]';
    document.querySelectorAll('[data-perspective-gallery="true"]').forEach((gallery) => {
      if (gallery.dataset.perspectiveInitialized) return;
      gallery.dataset.perspectiveInitialized = 'true';
      gallery.style.setProperty('--gallery-count', gallery.querySelectorAll(itemSelector).length);
      let activeItem = null;
      // Update the active card
      function setActive(item) {
        activeItem?.classList.remove('is-active');
        activeItem = item;
        activeItem?.classList.add('is-active');
      }
      // Touch and pen interaction
      gallery.addEventListener('pointerup', (event) => {
        if (event.pointerType === 'mouse') return;
        const item = event.target.closest(itemSelector);
        if (item && gallery.contains(item)) {
          setActive(activeItem === item ? null : item);
        }
      });
      // Reset on outside interaction
      document.addEventListener('pointerdown', (event) => {
        if (!gallery.contains(event.target) || !event.target.closest(itemSelector)) {
          setActive(null);
        }
      });
      // Reset when focus leaves the gallery
      gallery.addEventListener('focusout', (event) => {
        if (!gallery.contains(event.relatedTarget)) {
          setActive(null);
        }
      });
    });
  })();
