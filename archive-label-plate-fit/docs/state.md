# Archive Label Plate Fit: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Fixed toy plate40×65, width and height orientation swaps when rotated; both inclusive limits required.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value Fits plate.

Default60×30 does not fit; rotate to30×60 fits. Increase original width70, rotated height70 invalid.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Rotate affects the current orientation only; width and height native controls retain the original dimensions. The fit label uses inclusive bounds width ≤ 40 and height ≤ 65 in the current orientation. No automatic rotation search occurs.

### Input targets

- `#width` — input range; declared attributes {"type": "range", "min": "10", "max": "70", "value": "60"}
- `#height` — input range; declared attributes {"type": "range", "min": "10", "max": "70", "value": "30"}
- `#rotate` — button ; declared attributes {}

### Output targets

- `#archive-label-plate-fit` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
