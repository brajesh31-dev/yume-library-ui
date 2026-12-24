# Repair Paper Stock: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#slots` — input range; declared attributes {"type": "range", "min": "5", "max": "40", "value": "20"}
- `#sheets` — input range; declared attributes {"type": "range", "min": "0", "max": "40", "value": "12"}

- `#repair-paper-stock` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#remain` (p)
- `#status` (p)

## Model and exact expected fixture

Subtract sample count from capacity, distinguish spare and over; state never silently clamps. Not actual repair instructions.

Set slots18 sheets10, eight spare. Sheets25, seven over.

`#remain` should read 8 spare slots after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
