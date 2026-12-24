# Shelf Index: keyboard and feedback review

Native labels, named favorite buttons and textual count; no image-only state.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Enter aria moss into search, observe two of six fictional titles. Reset filters restores six.

### Control inventory

- `#search` — input search; declared attributes {"type": "search", "placeholder": "Moon, Aria…"}
- `#genre` — select ; options , Fantasy, Slice of life, Mystery
- `#sort` — select ; options title, pages
- `#favorites` — input checkbox; declared attributes {"type": "checkbox"}
- `#clear` — button button; declared attributes {"type": "button"}

### Output feedback

The fixture expects 2 / 6 BOOKS at `#count`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
