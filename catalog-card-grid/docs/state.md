# Catalog Card Grid: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Integer row and column dimensions, product determines card count and row-major labels.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 12 CARDS.

Choose four columns and three rows, twelve cards. Both one yields one.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#cols` — input range; declared attributes {"type": "range", "min": "1", "max": "5", "value": "2"}
- `#rows` — input range; declared attributes {"type": "range", "min": "1", "max": "5", "value": "3"}

### Output targets

- `#catalog-card-grid` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#grid` (div)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
