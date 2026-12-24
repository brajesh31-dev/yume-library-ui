# Pagination Proof: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#total` — input range; declared attributes {"type": "range", "min": "1", "max": "80", "value": "42"}
- `#per` — input range; declared attributes {"type": "range", "min": "2", "max": "12", "value": "8"}
- `#group` — input range; declared attributes {"type": "range", "min": "1", "max": "20", "value": "1"}

- `#pagination-proof` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

One-indexed group start=(i−1)p+1, end limited to total; group beyond available pages invalid.

Choose total21, per8, group3: 17–21. Group4 reports no such group.

`#result` should read 17–21 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
