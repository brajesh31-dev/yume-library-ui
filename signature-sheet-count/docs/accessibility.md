# Signature Sheet Count: keyboard and feedback review

Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set 21 pages, choose eight per signature, three signatures and three blanks. Sixteen pages with eight yields two and zero.

### Control inventory

- `#pages` — input range; declared attributes {"type": "range", "min": "1", "max": "96", "value": "17"}
- `#per` — select ; options 4, 8, 16

### Output feedback

The fixture expects 3 signatures / 3 blanks at `#result`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
