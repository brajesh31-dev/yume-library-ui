# Spine Ink Sample: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#mix` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "50"}

- `#spine-ink-sample` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#rgb` (p)
- `#status` (p)

## Model and exact expected fixture

Linear interpolation of three independent 8-bit sample channels, round nearest integer at bounded fraction.

At 50%, RGB110,91,88; quarter RGB75,72,82. Endpoints exact.

`#rgb` should read RGB 75, 72, 82 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
