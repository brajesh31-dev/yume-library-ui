# Paper Ribbon Comparison: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#a` — input range; declared attributes {"type": "range", "min": "10", "max": "100", "value": "60"}
- `#b` — input range; declared attributes {"type": "range", "min": "10", "max": "100", "value": "45"}

- `#paper-ribbon-comparison` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Signed difference identifies longer ribbon; zero yields equal; absolute value displays magnitude.

First50 second70:20 mm second longer. Both50 equal.

`#result` should read 20 mm second longer after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
