# Archive Label Plate Fit: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#width` — input range; declared attributes {"type": "range", "min": "10", "max": "70", "value": "60"}
- `#height` — input range; declared attributes {"type": "range", "min": "10", "max": "70", "value": "30"}
- `#rotate` — button ; declared attributes {}

- `#archive-label-plate-fit` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Fixed toy plate40×65, width and height orientation swaps when rotated; both inclusive limits required.

Default60×30 does not fit; rotate to30×60 fits. Increase original width70, rotated height70 invalid.

`#result` should read Fits plate after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
