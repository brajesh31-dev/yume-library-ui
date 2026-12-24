# Signature Sheet Count: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Ceiling division returns signature count, allocated slots minus requested page count gives blanks. Positive enumerated divisor.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value 3 signatures / 3 blanks.

Set 21 pages, choose eight per signature, three signatures and three blanks. Sixteen pages with eight yields two and zero.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#pages` — input range; declared attributes {"type": "range", "min": "1", "max": "96", "value": "17"}
- `#per` — select ; options 4, 8, 16

### Output targets

- `#signature-sheet-count` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
