# Reading Lamp: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#size` — input range; declared attributes {"type": "range", "min": "14", "max": "28", "value": "18"}
- `#line` — input range; declared attributes {"type": "range", "min": "1.2", "max": "2.2", "step": ".1", "value": "1.6"}
- `#width` — input range; declared attributes {"type": "range", "min": "24", "max": "60", "value": "44"}
- `#font` — select ; options serif, sans, mono
- `#theme` — select ; options paper, night, contrast
- `#download` — button button; declared attributes {"type": "button"}
- `#reset` — button button; declared attributes {"type": "button"}

- `#desk` (main)
- `#speech` (figcaption)
- `#theme-label` (span)
- `#sheet` (div)
- `#text` (div)
- `#size-out` (output)
- `#line-out` (output)
- `#width-out` (output)
- `#status` (p)

## Model and exact expected fixture

Local display settings control CSS variables/properties for fixed original sample text. Size, spacing, width, type family and theme are independent; restore returns original choices.

Set sample size24 and observe 24 px output. Restore page to default18. Do not supply protected text.

`#size-out` should read 24 px after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Original sample reading display only; no protected text, reading logs or external data.

Accessibility: Native inputs and textual display size, accessible layout requires later browser checks.
