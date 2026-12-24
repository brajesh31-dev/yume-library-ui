# Paper Ribbon Comparison: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Signed difference identifies longer ribbon; zero yields equal; absolute value displays magnitude.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value 20 mm second longer.

First50 second70:20 mm second longer. Both50 equal.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#a` — input range; declared attributes {"type": "range", "min": "10", "max": "100", "value": "60"}
- `#b` — input range; declared attributes {"type": "range", "min": "10", "max": "100", "value": "45"}

### Output targets

- `#paper-ribbon-comparison` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
