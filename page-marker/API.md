# Ribbon Mark: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#title` — input ; declared attributes {"maxlength": "60", "value": "Lanterns at Dawn"}
- `#total` — input number; declared attributes {"type": "number", "min": "1", "max": "2000", "value": "180"}
- `#current` — input range; declared attributes {"type": "range", "min": "0", "max": "180", "value": "48"}
- `#next` — button button; declared attributes {"type": "button"}
- `#save` — button button; declared attributes {"type": "button"}
- `#restore` — button button; declared attributes {"type": "button"}
- `#export` — button button; declared attributes {"type": "button"}

- `#marker` (main)
- `#speech` (figcaption)
- `#progress-text` (span)
- `#read-block` (div)
- `#ribbon` (div)
- `#page-label` (span)
- `#progress` (progress)
- `#remaining` (p)
- `#current-out` (output)
- `#status` (p)

## Model and exact expected fixture

Current modeled page divided by bounded total produces percentage. Saved snapshot includes fictional title and page, restored by named action. Clamp when total falls below current.

Set total200 current50; read 25.0% READ; use only imaginary progress.

`#progress-text` should read 25.0% READ after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local fictional sample reading progress, not real reading behavior or record.

Accessibility: Explicit page fields, count and percentage. Native named save/restore controls.
