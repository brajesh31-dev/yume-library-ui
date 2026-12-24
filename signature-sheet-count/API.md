# Signature Sheet Count: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#pages` — input range; declared attributes {"type": "range", "min": "1", "max": "96", "value": "17"}
- `#per` — select ; options 4, 8, 16

- `#signature-sheet-count` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Ceiling division returns signature count, allocated slots minus requested page count gives blanks. Positive enumerated divisor.

Set 21 pages, choose eight per signature, three signatures and three blanks. Sixteen pages with eight yields two and zero.

`#result` should read 3 signatures / 3 blanks after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
