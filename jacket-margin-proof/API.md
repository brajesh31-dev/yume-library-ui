# Jacket Margin Proof: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#width` — input range; declared attributes {"type": "range", "min": "20", "max": "120", "value": "80"}
- `#height` — input range; declared attributes {"type": "range", "min": "20", "max": "120", "value": "100"}
- `#trim` — input range; declared attributes {"type": "range", "min": "0", "max": "30", "value": "5"}

- `#jacket-margin-proof` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Width and height each subtract twice the same trim; positive remaining sides required before area.

Set width100, height80, trim10: 4800 mm². Reduce width20 at trim10: invalid.

`#result` should read 4800 mm² after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
