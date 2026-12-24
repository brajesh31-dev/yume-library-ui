# Chapter Caption Sequence: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#check` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#chapter-caption-sequence` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#list` (div)
- `#status` (p)

## Model and exact expected fixture

Three fixed original short craft captions form a permutation. Adjacent upward swap and exact goal comparison; reset preserves fixed labels.

Move Choose paper up; check correct. Reset and check yields try again.

`#summary` should read CORRECT after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
