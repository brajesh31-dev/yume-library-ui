# Catalog Card Grid: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#cols` — input range; declared attributes {"type": "range", "min": "1", "max": "5", "value": "2"}
- `#rows` — input range; declared attributes {"type": "range", "min": "1", "max": "5", "value": "3"}

- `#catalog-card-grid` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#grid` (div)
- `#status` (p)

## Model and exact expected fixture

Integer row and column dimensions, product determines card count and row-major labels.

Choose four columns and three rows, twelve cards. Both one yields one.

`#summary` should read 12 CARDS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
