# Folio Digit Total: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#digits` — input ; declared attributes {"maxlength": "4", "value": "1234"}

- `#folio-digit-total` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Validate exactly four ASCII digits then add values; leading zero retained input. No credential, ISBN or authenticity check.

Enter 8021: eleven toy points. Three digits gives invalid sample.

`#result` should read 11 toy points after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
