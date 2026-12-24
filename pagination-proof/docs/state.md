# Pagination Proof: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

One-indexed group start=(i−1)p+1, end limited to total; group beyond available pages invalid.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value 17–21.

Choose total21, per8, group3: 17–21. Group4 reports no such group.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#total` — input range; declared attributes {"type": "range", "min": "1", "max": "80", "value": "42"}
- `#per` — input range; declared attributes {"type": "range", "min": "2", "max": "12", "value": "8"}
- `#group` — input range; declared attributes {"type": "range", "min": "1", "max": "20", "value": "1"}

### Output targets

- `#pagination-proof` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
