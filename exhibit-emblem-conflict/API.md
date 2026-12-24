# Exhibit Emblem Conflict: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#first` — select ; options Leaf, Moon, Bird
- `#second` — select ; options Moon, Leaf, Bird

- `#exhibit-emblem-conflict` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Two independently selected motifs must be distinct; equality reports conflict without changing values.

Choose first Moon and second Bird, ready Moon/Bird. Select second Moon, duplicate.

`#result` should read Moon / Bird after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

Accessibility: Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.
