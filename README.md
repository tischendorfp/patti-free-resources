# P003 — Mouse Image Trail

A decorative mouse-driven image trail by Patti Supply. Built with vanilla JavaScript and the native Web Animations API. No external dependencies.

## Quick start

Open `index.html` in a modern browser. Keep the `assets` folder alongside the HTML file.


### Custom code

1. Copy `component.html` into your page body.
2. Include `style.css` in your document head using `<link rel="stylesheet" href="style.css">`.
3. Include `<script src="script.js" defer></script>` in the head, or load the script at the end of the body after the markup.
4. Copy the assets or replace the image URLs. Do not copy the Webflow runtime or jQuery.

## Animation customization

Edit these four constants near the top of `script.js` (or in the Webflow page script):

| Setting | Default | Description |
| --- | --- | --- |
| `distance` | 65 | Minimum movement in CSS pixels between images. Lower values produce a denser trail. Use a positive number. |
| `duration` | 1500 | Animation duration in milliseconds. Higher values keep images visible longer, subject to pool reuse. Use a positive number. |
| `drift` | 0.5 | Directional travel multiplier relative to distance. Higher values increase directional travel. A separate 25px downward offset remains. |
| `rotation` | 5 | Maximum initial rotation in degrees; final rotation can reach 1.5 times this value. Set to 0 to disable rotation. |

Settings apply to all instances initialized by this script. The first mouse movement can trigger an image immediately. Rapid movement may reuse an image before its previous animation finishes.

## Visual customization

Edit the component classes in Webflow or `style.css`: background, heading text and typography, container height, image width, aspect ratio, border radius and layer order. The demo uses a 16rem image width and a 3:4 ratio. Add or remove images without changing the script. Keep the heading level appropriate to your page.

## Required structure and styles

- Root: `data-trail="true"`, relative positioning and hidden overflow.
- Image layer: absolute positioning with `inset: 0`, `pointer-events: none`, and `aria-hidden="true"`.
- Each image: `data-trail-image="true"`, absolute positioning at top/left zero, and initial opacity zero. Keep `alt=""` for decorative images.
- Keep the image layer and content in separate stacking layers. The demo places images above the heading; move the image layer behind the content if readability requires it.
- Class names can change if corresponding CSS is updated; the script selects data attributes. Avoid nesting trail instances inside one another.

## Accessibility and device behavior

Only mouse pointer events trigger the trail. Touch and pen input do not. A mouse connected to a touch-capable device can still trigger it. Reduced motion disables the effect and cancels active animations when enabled. The content remains visible without JavaScript; the decorative images are hidden by CSS. The effect requires no keyboard interaction and must not convey essential information.

## Performance and compatibility

The existing image pool is reused; no extra DOM nodes or permanent animation loop are created. Pointer work is scheduled at most once per animation frame. Transform and opacity are animated using the Web Animations API. Images that have not loaded successfully are skipped. Multiple separate instances are supported; initialization runs once per root. Insert components before initialization.

Use compressed WebP images, ideally sized for the displayed width and target pixel density. The demo loads images eagerly, including on touch and reduced-motion devices. This trades bandwidth for immediate availability. A smaller pool can reduce downloads but may cause earlier image reuse.

Requires a modern browser supporting Pointer Events, Web Animations API, matchMedia change events and CSS aspect-ratio. The supplied Webflow version was reported tested in Chrome, Safari and Firefox; this standalone export has not been independently browser-tested. No measured performance benchmark is claimed.

## Image credits

See `CREDITS.md` for original filenames. Verify redistribution rights before publishing the included demo assets or replace them with your own images.
