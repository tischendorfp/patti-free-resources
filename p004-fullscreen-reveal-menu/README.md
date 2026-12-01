# P004 — Fullscreen Reveal Menu

A fullscreen navigation with staggered link reveals, a morphing menu toggle, and smooth CSS transitions. Built with vanilla JavaScript.

## Standalone installation

Open `index.html` to preview. For integration, insert `component.html`, load `style.css` in the head and `script.js` before the closing body tag. No external dependencies.

## How to customize

- **Appearance:** Adjust colors, typography and spacing in the Webflow Designer or standalone CSS.
- **Links:** Duplicate or remove entire link wrappers. Keep the data attributes; stagger timing adapts automatically.
- **Animation:** Adjust durations, easing and stagger in the CSS embed. Keep the overlay transform transition first in the transition list and align the visibility delay with its closing duration.
- **Integration:** Remove the optional demo content and reset the root minimum height and background as needed. Keep the header and overlay fixed, and avoid transformed ancestors.
- **Accessibility:** Supports Escape, keyboard focus management and reduced motion. Safari may require enabling full Tab navigation in its advanced settings.

## Technical notes

The original Webflow animation CSS and JavaScript are preserved. Scroll lock is released after the closing transform transition, with a timeout fallback. The overlay uses `100svh` as exported. Use one menu per page; concurrent instances are not supported reliably. The background is not fully inert while open. Root rem sizing depends on the host document. Placeholder links must be replaced before production use.
