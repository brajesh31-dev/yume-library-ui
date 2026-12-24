# Loan Slip: keyboard and feedback review

Native date and duration controls with explicit local count; named return and undo.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Use imaginary date 2028-02-25 and seven days, create model loan; one of four loan records. Return and undo.

### Control inventory

- `#book` — select ; declared attributes {}
- `#date` — input date; declared attributes {"type": "date", "value": "2026-01-03"}
- `#days` — select ; options 7, 14, 21
- `#checkout` — button submit; declared attributes {"type": "submit"}
- `#undo` — button button; declared attributes {"type": "button"}
- `#download` — button button; declared attributes {"type": "button"}

### Output feedback

The fixture expects 1 / 4 LOANS at `#count`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
