# Archive Strip Remainder: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Floor division yields complete equal strips; positive divisor modulus remains unused width.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value 6 strips / 11 mm left.

Set 83 and 12: six strips and eleven mm left. Set 60 and 12: zero left.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#sheet` — input range; declared attributes {"type": "range", "min": "20", "max": "100", "value": "70"}
- `#strip` — input range; declared attributes {"type": "range", "min": "5", "max": "20", "value": "10"}

### Output targets

- `#archive-strip-remainder` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
