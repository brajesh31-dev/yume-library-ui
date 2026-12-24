# Binding Ribbon Allocation: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#rose` — input range; declared attributes {"type": "range", "min": "0", "max": "30", "value": "8"}
- `#blue` — input range; declared attributes {"type": "range", "min": "0", "max": "30", "value": "7"}

- `#binding-ribbon-allocation` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#left` (p)
- `#status` (p)

## Model and exact expected fixture

Two independent integer allocations subtract from fixed 30cm; negative remainder is explicit conflict.

Set rose12 blue9; nine cm remain. Both30 means over30.

`#left` should read 9 cm remaining after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
