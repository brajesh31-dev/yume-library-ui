# Bookplate Press: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Decorative owner label assigned as text; predefined motif toggles and ink/border settings derive artwork. Existing runtime unchanged, no new SVG remote sources.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#owner` and value Moon paper.

Set fictional label Moon paper; owner text becomes Moon paper. Try only imaginary text.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#name` — input ; declared attributes {"maxlength": "45", "value": "My little library"}
- `#motif` — select ; options leaf, moon, book
- `#ink` — input color; declared attributes {"type": "color", "value": "#874d58"}
- `#border-style` — select ; options solid, dotted
- `#export` — button button; declared attributes {"type": "button"}
- `#reset` — button button; declared attributes {"type": "button"}

### Output targets

- `#press` (main)
- `#speech` (figcaption)
- `#card` (svg)
- `#card-title` (title)
- `#leaf` (symbol)
- `#moon` (symbol)
- `#book` (symbol)
- `#border` (rect)
- `#motif-use` (use)
- `#owner` (text)
- `#status` (p)

Original decorative paper emblem only; no ownership credential, protected art or personal records. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
