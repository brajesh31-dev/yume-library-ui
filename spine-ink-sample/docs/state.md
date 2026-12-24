# Spine Ink Sample: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Linear interpolation of three independent 8-bit sample channels, round nearest integer at bounded fraction.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#rgb` and value RGB 75, 72, 82.

At 50%, RGB110,91,88; quarter RGB75,72,82. Endpoints exact.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#mix` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "50"}

### Output targets

- `#spine-ink-sample` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#rgb` (p)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
