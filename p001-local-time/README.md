# P001 — Local Time

A lightweight, dependency-free clock that displays the current time and timezone.

## Usage

1. Copy the markup from `component.html` into your page.
2. Load `script.js` using `<script src="script.js" defer></script>` (adjust the path as needed).
3. Style the component with your own CSS if desired.

## Timezone

Set `data-p001-timezone` on the root element to a valid IANA timezone, such as `Europe/Berlin`, `America/New_York`, or `Asia/Tokyo`.

If omitted, the clock defaults to `Europe/Berlin`.

The timezone label depends on the visitor's browser locale and may appear as an abbreviation or GMT offset. Daylight saving time is handled automatically.

## Selectors

- `.p001-local-time` — Clock wrapper
- `[data-p001="time"]` — Hours and minutes
- `[data-p001="zone"]` — Timezone label

Multiple clocks on the same page are supported. The time updates approximately once per minute.

No CSS or external libraries are required.