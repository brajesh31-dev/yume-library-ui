# Spine Ink Sample: keyboard and feedback review

Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: At 50%, RGB110,91,88; quarter RGB75,72,82. Endpoints exact.

### Control inventory

- `#mix` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "50"}

### Output feedback

The fixture expects RGB 75, 72, 82 at `#rgb`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
