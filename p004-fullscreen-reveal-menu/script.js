
  (() => {
    'use strict';
    document.querySelectorAll('[data-menu="true"]').forEach((menu, index) => {
      const toggle = menu.querySelector('[data-menu-toggle]');
      const label = menu.querySelector('[data-menu-label]');
      const overlay = menu.querySelector('[data-menu-overlay]');
      const links = [...menu.querySelectorAll('[data-menu-link]')];
      if (!toggle || !label || !overlay) return;
      if (menu.dataset.menuInitialized) return;
      menu.dataset.menuInitialized = 'true';
      let isOpen = false;
      let previousFocus = null;
      let previousOverflow = '';
      let closeTimer = null;
      // Accessibility setup
      if (!overlay.id) {
        let id = `p004-menu-overlay-${index + 1}`;
        while (document.getElementById(id)) {
          id += '-1';
        }
        overlay.id = id;
      }
      toggle.setAttribute('aria-controls', overlay.id);
      toggle.setAttribute('aria-expanded', 'false');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.inert = true;
      const openLabel = label.textContent.trim();
      const closeLabel = 'Close';
      // Set dynamic stagger order
      links.forEach((link, index) => {
        link.style.setProperty('--menu-index', index);
      });
      // Complete closing after the animation
      function finishClose() {
        if (isOpen || closeTimer === null) return;
        clearTimeout(closeTimer);
        closeTimer = null;
        overlay.inert = true;
        document.body.style.overflow = previousOverflow;
        previousFocus = null;
      }
      // Open menu
      function openMenu() {
        if (isOpen) return;
        if (closeTimer !== null) {
          clearTimeout(closeTimer);
          closeTimer = null;
        } else {
          previousFocus = document.activeElement;
          previousOverflow = document.body.style.overflow;
        }
        isOpen = true;
        document.body.style.overflow = 'hidden';
        menu.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
        overlay.setAttribute('aria-hidden', 'false');
        overlay.inert = false;
        label.textContent = closeLabel;
        toggle.focus({ preventScroll: true });
      }
      // Close menu
      function closeMenu() {
        if (!isOpen) return;
        isOpen = false;
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        label.textContent = openLabel;
        const focusTarget = previousFocus instanceof HTMLElement && previousFocus.isConnected && !overlay.contains(previousFocus) ? previousFocus : toggle;
        focusTarget.focus({ preventScroll: true });
        overlay.setAttribute('aria-hidden', 'true');
        // Read the overlay transform transition timing
        const styles = getComputedStyle(overlay);
        const toMs = (value) => parseFloat(value) * (value.trim().endsWith('ms') ? 1 : 1000);
        const duration = toMs(styles.transitionDuration.split(',')[0]);
        const delay = toMs(styles.transitionDelay.split(',')[0]);
        closeTimer = setTimeout(finishClose, Math.max(0, duration + delay) + (duration > 0 ? 50 : 0));
      }
      // Release scroll lock after the overlay transition
      overlay.addEventListener('transitionend', (event) => {
        if (event.target === overlay && event.propertyName === 'transform') {
          finishClose();
        }
      });
      // Toggle menu
      toggle.addEventListener('click', () => {
        isOpen ? closeMenu() : openMenu();
      });
      // Close menu when a navigation link is activated
      overlay.addEventListener('click', (event) => {
        if (event.target.closest('a[href]')) {
          closeMenu();
        }
      });
      // Keyboard navigation and focus management
      document.addEventListener('keydown', (event) => {
        if (closeTimer !== null && event.key === 'Tab') {
          event.preventDefault();
          toggle.focus({ preventScroll: true });
          return;
        }
        if (!isOpen) return;
        if (event.key === 'Escape') {
          event.preventDefault();
          closeMenu();
          return;
        }
        if (event.key !== 'Tab') return;
        const focusable = [toggle, ...overlay.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')].filter((element) => {
          return element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length > 0 && getComputedStyle(element).visibility === 'visible';
        });
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (!first || !last) return;
        if (!focusable.includes(active)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      });
    });
  })();
