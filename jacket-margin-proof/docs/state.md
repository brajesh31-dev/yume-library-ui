# Jacket Margin Proof: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Width and height each subtract twice the same trim; positive remaining sides required before area.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value 4800 mm².

Set width100, height80, trim10: 4800 mm². Reduce width20 at trim10: invalid.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#width` — input range; declared attributes {"type": "range", "min": "20", "max": "120", "value": "80"}
- `#height` — input range; declared attributes {"type": "range", "min": "20", "max": "120", "value": "100"}
- `#trim` — input range; declared attributes {"type": "range", "min": "0", "max": "30", "value": "5"}

### Output targets

- `#jacket-margin-proof` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
