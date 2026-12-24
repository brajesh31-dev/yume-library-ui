# Margin Notes: keyboard and feedback review

Named editor actions and text count provide state independent of art.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Search nonexistent fictional sample for zero of two notes; clear to restore both. Never use real private reading notes.

### Control inventory

- `#book` — input ; declared attributes {"maxlength": "60", "placeholder": "My current book"}
- `#page` — input number; declared attributes {"type": "number", "min": "0", "max": "2000", "placeholder": "Page"}
- `#text` — textarea ; declared attributes {"maxlength": "500", "placeholder": "Write your own thought…"}
- `#save` — button submit; declared attributes {"type": "submit"}
- `#cancel` — button button; declared attributes {"type": "button"}
- `#search` — input search; declared attributes {"type": "search", "placeholder": "Book or reflection"}
- `#undo` — button button; declared attributes {"type": "button"}
- `#download` — button button; declared attributes {"type": "button"}

### Output feedback

The fixture expects 0 / 2 NOTES at `#count`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
