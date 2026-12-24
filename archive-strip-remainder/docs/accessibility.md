# Archive Strip Remainder: keyboard and feedback review

Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set 83 and 12: six strips and eleven mm left. Set 60 and 12: zero left.

### Control inventory

- `#sheet` — input range; declared attributes {"type": "range", "min": "20", "max": "100", "value": "70"}
- `#strip` — input range; declared attributes {"type": "range", "min": "5", "max": "20", "value": "10"}

### Output feedback

The fixture expects 6 strips / 11 mm left at `#result`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
