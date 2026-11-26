  (() => {
    const clocks = document.querySelectorAll('.p001-local-time');
    if (!clocks.length) return;
    const formatters = new Map();
    function updateClocks() {
      const now = new Date();
      clocks.forEach((clock) => {
        const time = clock.querySelector('[data-p001="time"]');
        const zone = clock.querySelector('[data-p001="zone"]');
        if (!time || !zone) return;
        // Use Berlin unless another timezone is specified.
        const timeZone = clock.getAttribute('data-p001-timezone') || 'Europe/Berlin';
        try {
          // Reuse the formatter for each timezone.
          if (!formatters.has(timeZone)) {
            formatters.set(
              timeZone,
              new Intl.DateTimeFormat(undefined, {
                timeZone,
                hour: '2-digit',
                minute: '2-digit',
                hourCycle: 'h23',
                timeZoneName: 'short',
              }),
            );
          }
          const parts = formatters.get(timeZone).formatToParts(now);
          const getPart = (type) => parts.find((part) => part.type === type)?.value || '';
          // Update the displayed time and timezone.
          time.textContent = `${getPart('hour')}:${getPart('minute')}`;
          zone.textContent = getPart('timeZoneName');
        } catch (error) {
          console.warn('P001: Invalid timezone:', timeZone, error);
        }
      });
      // Update at the next minute change.
      const delay = 60000 - (Date.now() % 60000) + 50;
      setTimeout(updateClocks, delay);
    }
    updateClocks();
  })();