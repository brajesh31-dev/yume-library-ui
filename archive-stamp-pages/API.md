# Archive Stamp Pages: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#motif` — select ; options Leaf, Moon, Bird
- `#undo` — button ; declared attributes {"disabled": null}

- `#archive-stamp-pages` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#pages` (div)
- `#status` (p)

## Model and exact expected fixture

Eight optional motif cells, toggle add/clear, full board snapshot before each change; undo restores previous eight states.

Stamp page1 Leaf and page2 Moon; undo returns exactly one stamped.

`#summary` should read 1/8 MARKED after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
