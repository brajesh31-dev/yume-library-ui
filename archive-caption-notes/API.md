# Archive Caption Notes: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#caption` — input ; declared attributes {"maxlength": "40", "value": "Moon paper"}
- `#add` — button ; declared attributes {}
- `#undo` — button ; declared attributes {"disabled": null}

- `#archive-caption-notes` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#list` (div)
- `#status` (p)

## Model and exact expected fixture

Local sample caption records, increasing ID, trimmed text; removed full object pushed history and restored in ID order.

Add Moon paper, remove ID2, undo returns two captions. Empty caption rejects.

`#summary` should read 2 CAPTIONS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
