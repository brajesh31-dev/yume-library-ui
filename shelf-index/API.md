# Shelf Index: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#search` — input search; declared attributes {"type": "search", "placeholder": "Moon, Aria…"}
- `#genre` — select ; options , Fantasy, Slice of life, Mystery
- `#sort` — select ; options title, pages
- `#favorites` — input checkbox; declared attributes {"type": "checkbox"}
- `#clear` — button button; declared attributes {"type": "button"}

- `#shelf` (main)
- `#speech` (figcaption)
- `#status` (p)
- `#count` (span)
- `#books` (div)

## Model and exact expected fixture

Fixed invented book array filtered by literal case-insensitive search and exact genre; sort changes order without mutating source. Favorite flags stay local and reset restores filters.

Enter aria moss into search, observe two of six fictional titles. Reset filters restores six.

`#count` should read 2 / 6 BOOKS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Original invented catalog only, never actual reading history or protected text.

Accessibility: Native labels, named favorite buttons and textual count; no image-only state.
