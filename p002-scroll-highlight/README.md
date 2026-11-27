# P002 — Scroll Highlight Text

A lightweight scroll-triggered text highlight effect using CSS and vanilla JavaScript.


## Usage

1. Copy the markup from component.html into your page.

2. Add the styles from style.css to your project.

3. Load script.js using <script src="script.js" defer></script> (adjust the path as needed).


## Customization

Text: Edit the paragraph and wrap any words or phrases you want to highlight in .p002-scroll-highlight_mark.

Color: Change the highlight color in style.css.

Timing: Adjust the transition duration and delay in style.css.

Scroll trigger: Change the rootMargin value in script.js to control when the animation starts.

Styling: The component includes only the CSS required for the highlight effect. Typography, spacing, and layout are intentionally left unstyled so you can match your project's design.


## Accessibility

Respects prefers-reduced-motion. When enabled, highlights remain visible without animation.


## Notes

Supports multiple components and highlights on the same page. No external libraries are required.