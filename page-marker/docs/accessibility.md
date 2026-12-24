# Ribbon Mark: keyboard and feedback review

Explicit page fields, count and percentage. Native named save/restore controls.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set total200 current50; read 25.0% READ; use only imaginary progress.

### Control inventory

- `#title` — input ; declared attributes {"maxlength": "60", "value": "Lanterns at Dawn"}
- `#total` — input number; declared attributes {"type": "number", "min": "1", "max": "2000", "value": "180"}
- `#current` — input range; declared attributes {"type": "range", "min": "0", "max": "180", "value": "48"}
- `#next` — button button; declared attributes {"type": "button"}
- `#save` — button button; declared attributes {"type": "button"}
- `#restore` — button button; declared attributes {"type": "button"}
- `#export` — button button; declared attributes {"type": "button"}

### Output feedback

The fixture expects 25.0% READ at `#progress-text`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
