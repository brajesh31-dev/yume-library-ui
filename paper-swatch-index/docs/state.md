# Paper Swatch Index: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Fixed sample array; case-insensitive substring and exact shade intersection, no deletion or storage.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1 SWATCHES.

Choose Blue and search River, one matching swatch. Unknown query gives zero.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Query matching is case-insensitive against the swatch name only and does not trim whitespace; the exact shade filter is independent. An unknown query or extra literal whitespace can result in zero matching entries.

### Input targets

- `#query` — input search; declared attributes {"type": "search"}
- `#shade` — select ; options All, Blue, Rose

### Output targets

- `#paper-swatch-index` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#list` (div)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
