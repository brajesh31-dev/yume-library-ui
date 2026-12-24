# Archive Strip Remainder: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#sheet` — input range; declared attributes {"type": "range", "min": "20", "max": "100", "value": "70"}
- `#strip` — input range; declared attributes {"type": "range", "min": "5", "max": "20", "value": "10"}

- `#archive-strip-remainder` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Floor division yields complete equal strips; positive divisor modulus remains unused width.

Set 83 and 12: six strips and eleven mm left. Set 60 and 12: zero left.

`#result` should read 6 strips / 11 mm left after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
