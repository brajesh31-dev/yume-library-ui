# Bookplate Press: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#name` — input ; declared attributes {"maxlength": "45", "value": "My little library"}
- `#motif` — select ; options leaf, moon, book
- `#ink` — input color; declared attributes {"type": "color", "value": "#874d58"}
- `#border-style` — select ; options solid, dotted
- `#export` — button button; declared attributes {"type": "button"}
- `#reset` — button button; declared attributes {"type": "button"}

- `#press` (main)
- `#speech` (figcaption)
- `#card` (svg)
- `#card-title` (title)
- `#leaf` (symbol)
- `#moon` (symbol)
- `#book` (symbol)
- `#border` (rect)
- `#motif-use` (use)
- `#owner` (text)
- `#status` (p)

## Model and exact expected fixture

Decorative owner label assigned as text; predefined motif selection and ink/border settings derive artwork. Existing runtime unchanged, no new SVG remote sources.

Set fictional label Moon paper; owner text becomes Moon paper. Try only imaginary text.

`#owner` should read Moon paper after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Original decorative paper emblem only; no ownership credential, protected art or personal records.

Accessibility: Native labels and exact text output, decorative vector shape not sole representation.
