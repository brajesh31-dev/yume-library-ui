# Shelf Index: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Fixed invented book array filtered by literal case-insensitive search and exact genre; sort changes order without mutating source. Favorite flags stay local and reset restores filters.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#count` and value 2 / 6 BOOKS.

Enter aria moss into search, observe two of six fictional titles. Reset filters restores six.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Reset filters clears query, genre, sort and the favorites-only checkbox, but it does not remove favorite flags. Favorite button state persists for the current document session. The button label remains available when list rows are rebuilt; a host should not assume a previously stored button node still represents the current list.

### Input targets

- `#search` — input search; declared attributes {"type": "search", "placeholder": "Moon, Aria…"}
- `#genre` — select ; options , Fantasy, Slice of life, Mystery
- `#sort` — select ; options title, pages
- `#favorites` — input checkbox; declared attributes {"type": "checkbox"}
- `#clear` — button button; declared attributes {"type": "button"}

### Output targets

- `#shelf` (main)
- `#speech` (figcaption)
- `#status` (p)
- `#count` (span)
- `#books` (div)

Original invented catalog only, never actual reading history or protected text. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
