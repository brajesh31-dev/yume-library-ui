# Journal Label Checklist: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#clear` — button ; declared attributes {}

- `#journal-label-checklist` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#tasks` (div)
- `#status` (p)

## Model and exact expected fixture

Five fixed checkbox flags; derived count and clear action, not reading progress or real records.

Mark Cover label and Ink swatch; two ready. Clear zero.

`#summary` should read 2/5 READY after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
