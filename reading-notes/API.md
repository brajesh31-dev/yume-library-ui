# Margin Notes: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#book` — input ; declared attributes {"maxlength": "60", "placeholder": "My current book"}
- `#page` — input number; declared attributes {"type": "number", "min": "0", "max": "2000", "placeholder": "Page"}
- `#text` — textarea ; declared attributes {"maxlength": "500", "placeholder": "Write your own thought…"}
- `#save` — button submit; declared attributes {"type": "submit"}
- `#cancel` — button button; declared attributes {"type": "button"}
- `#search` — input search; declared attributes {"type": "search", "placeholder": "Book or reflection"}
- `#undo` — button button; declared attributes {"type": "button"}
- `#download` — button button; declared attributes {"type": "button"}

- `#notes` (main)
- `#speech` (figcaption)
- `#form` (form)
- `#form-title` (h2)
- `#status` (p)
- `#count` (span)
- `#entries` (div)

## Model and exact expected fixture

Local fictional notes array with monotonic IDs and separate editing state; search filters visible entries, add/edit/remove/undo retain modeled data; explicit export only.

Search nonexistent fictional sample for zero of two notes; clear to restore both. Never use real private reading notes.

`#count` should read 0 / 2 NOTES after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Imaginary sample notes only, no actual reading records, protected excerpts or external services.

Accessibility: Named editor actions and text count provide state independent of art.
