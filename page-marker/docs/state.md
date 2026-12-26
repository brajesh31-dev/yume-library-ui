# Ribbon Mark: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Current modeled page divided by bounded total produces percentage. Saved snapshot includes fictional title and page, restored by named action. Clamp when total falls below current.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#progress-text` and value 25.0% READ.

Set total200 current50; read 25.0% READ; use only imaginary progress.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Save stores the trimmed title (Untitled if blank), bounded total and current page as one in-memory snapshot. Restore updates all three fields. The existing JSON download uses current displayed state, not necessarily the previously saved marker; saving and downloading are distinct. The total value is normalized to a whole number between 1 and 2,000 on change and current is clamped to the accepted total.

### Input targets

- `#title` — input ; declared attributes {"maxlength": "60", "value": "Lanterns at Dawn"}
- `#total` — input number; declared attributes {"type": "number", "min": "1", "max": "2000", "value": "180"}
- `#current` — input range; declared attributes {"type": "range", "min": "0", "max": "180", "value": "48"}
- `#next` — button button; declared attributes {"type": "button"}
- `#save` — button button; declared attributes {"type": "button"}
- `#restore` — button button; declared attributes {"type": "button"}
- `#export` — button button; declared attributes {"type": "button"}

### Output targets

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

Local fictional sample reading progress, not real reading behavior or record. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
