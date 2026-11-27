  (() => {
    const components = document.querySelectorAll('.p002-scroll-highlight');
    if (!components.length) return;

    // Respect reduced motion preferences.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Show or hide highlights based on scroll position.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      {
        rootMargin: '0px 0px -35% 0px',
        threshold: 0,
      },
    );

    components.forEach((component) => {
      // Stagger multiple highlights.
      component.querySelectorAll('.p002-scroll-highlight_mark').forEach((mark, index) => {
        mark.style.setProperty('--p002-delay', `${200 + index * 180}ms`);
      });

      observer.observe(component);
    });
  })();