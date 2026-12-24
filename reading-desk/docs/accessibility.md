# Reading Lamp: keyboard and feedback review

Native inputs and textual display size, accessible layout requires later browser checks.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set sample size24 and observe 24 px output. Restore page to default18. Do not supply protected text.

### Control inventory

- `#size` — input range; declared attributes {"type": "range", "min": "14", "max": "28", "value": "18"}
- `#line` — input range; declared attributes {"type": "range", "min": "1.2", "max": "2.2", "step": ".1", "value": "1.6"}
- `#width` — input range; declared attributes {"type": "range", "min": "24", "max": "60", "value": "44"}
- `#font` — select ; options serif, sans, mono
- `#theme` — select ; options paper, night, contrast
- `#download` — button button; declared attributes {"type": "button"}
- `#reset` — button button; declared attributes {"type": "button"}

### Output feedback

The fixture expects 24 px at `#size-out`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
