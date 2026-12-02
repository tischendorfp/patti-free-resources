A diagonal image gallery with a smooth perspective reveal on hover, tap and keyboard focus. Built with CSS and vanilla JavaScript.

** Installation

No external libraries or build tools are required.

Open index.html in a modern browser. To integrate, copy component.html, include style.css, load script.js after the markup, and retain the assets/ directory or replace the image URLs with your own.
Customization
- Replace the six images with portrait images (2:3 recommended). Supply descriptive alt text for meaningful images.
- Duplicate or remove complete items, retaining data-perspective-item="true" and tabindex="0". Keep data-perspective-gallery="true" on the root.
- Change the background and desktop card width in the layout section of style.css. The exported desktop width is 18rem.
- Adjust --gallery-angle and --gallery-overlap for the diagonal layout. The responsive rule overrides overlap below 992px.
- Adjust --image-lift, --image-depth, --image-rotation and --image-skew in the relevant interaction states. Transform duration is 0.65s; dimming duration is 0.4s.


** Behavior and limitations

Mouse hover reveals a card; touch or pen pointer release toggles it. Outside interaction resets selection. Tab and Shift+Tab reveal focused cards; Enter, Space and Escape are not activation controls. Reduced motion disables transitions, not the state change itself. Multiple roots initialize independently. No animation loops or resize listeners are used.

Card count is read at initialization. Responsive sizing below 992px uses viewport width, not container width; desktop sizing remains fixed. Large card counts or narrow parent containers can cause clipping or small touch targets. Dynamic DOM changes after initialization are not automatically counted.

Modern browsers supporting CSS :has(), :focus-visible, aspect-ratio, svh and Pointer Events are required for the full experience. The standalone package has not been visually browser-tested.

The original export has empty alt attributes and duplicate image URLs in srcset; these are preserved to avoid unapproved changes. See CREDITS.md for image provenance and licensing status.