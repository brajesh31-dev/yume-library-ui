# Reading Lamp: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Local display settings control CSS variables/properties for fixed original sample text. Size, spacing, width, type family and theme are independent; restore returns original choices.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#size-out` and value 24 px.

Set sample size24 and observe 24 px output. Restore page to default18. Do not supply protected text.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Download produces CSS selectors .reader-sheet and .reader-text reflecting current theme and typography, not copied sample text or artwork. The theme is represented by a fixed data-theme in the demo; the returned style values remain inside the private render function and are not an exported API.

### Input targets

- `#size` — input range; declared attributes {"type": "range", "min": "14", "max": "28", "value": "18"}
- `#line` — input range; declared attributes {"type": "range", "min": "1.2", "max": "2.2", "step": ".1", "value": "1.6"}
- `#width` — input range; declared attributes {"type": "range", "min": "24", "max": "60", "value": "44"}
- `#font` — select ; options serif, sans, mono
- `#theme` — select ; options paper, night, contrast
- `#download` — button button; declared attributes {"type": "button"}
- `#reset` — button button; declared attributes {"type": "button"}

### Output targets

- `#desk` (main)
- `#speech` (figcaption)
- `#theme-label` (span)
- `#sheet` (div)
- `#text` (div)
- `#size-out` (output)
- `#line-out` (output)
- `#width-out` (output)
- `#status` (p)

Original sample reading display only; no protected text, reading logs or external data. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
