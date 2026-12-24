# Bookplate Press: keyboard and feedback review

Native labels and exact text output, decorative vector shape not sole representation.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set fictional label Moon paper; owner text becomes Moon paper. Try only imaginary text.

### Control inventory

- `#name` — input ; declared attributes {"maxlength": "45", "value": "My little library"}
- `#motif` — select ; options leaf, moon, book
- `#ink` — input color; declared attributes {"type": "color", "value": "#874d58"}
- `#border-style` — select ; options solid, dotted
- `#export` — button button; declared attributes {"type": "button"}
- `#reset` — button button; declared attributes {"type": "button"}

### Output feedback

The fixture expects Moon paper at `#owner`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
