# Emblem Motif Pairs: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#reset` — button ; declared attributes {}

- `#emblem-motif-pairs` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#cards` (div)
- `#status` (p)

## Model and exact expected fixture

Fixed six motif cards; first and second reveal, mismatch clears when next action, matched set persists, reset restores all.

Open Card1 and Card4 to match Leaf; one pair. Reset zero.

`#summary` should read 1/3 PAIRS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
