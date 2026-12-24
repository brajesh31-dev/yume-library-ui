# Archive Label Ordinal: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Sort copied array by title or integer ordinal. Original source array remains stable.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#list .card` and value Leaf slip / 1.

Select ordinal; Leaf slip / 1 first. Title order first Aurora card / 8.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#sort` — select ; options title, number

### Output targets

- `#archive-label-ordinal` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#list` (div)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
