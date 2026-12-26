# Margin Notes: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Local fictional notes array with monotonic IDs and separate editing state; search filters visible entries, add/edit/remove/undo retain modeled data; explicit export only.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#count` and value 0 / 2 NOTES.

Search nonexistent fictional sample for zero of two notes; clear to restore both. Never use real private reading notes.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Search changes only visible note rows and count; Download exports all current saved entries, even those hidden by the search, not just the visible cards. Unsubmitted form drafts and removed notes are excluded. Undo restores only the most recently deleted record, not an earlier edit. Optional page is either null or a whole 0–2,000. Do not enter or export private reading records or protected excerpts.

### Input targets

- `#book` — input ; declared attributes {"maxlength": "60", "placeholder": "My current book"}
- `#page` — input number; declared attributes {"type": "number", "min": "0", "max": "2000", "placeholder": "Page"}
- `#text` — textarea ; declared attributes {"maxlength": "500", "placeholder": "Write your own thought…"}
- `#save` — button submit; declared attributes {"type": "submit"}
- `#cancel` — button button; declared attributes {"type": "button"}
- `#search` — input search; declared attributes {"type": "search", "placeholder": "Book or reflection"}
- `#undo` — button button; declared attributes {"type": "button"}
- `#download` — button button; declared attributes {"type": "button"}

### Output targets

- `#notes` (main)
- `#speech` (figcaption)
- `#form` (form)
- `#form-title` (h2)
- `#status` (p)
- `#count` (span)
- `#entries` (div)

Imaginary sample notes only, no actual reading records, protected excerpts or external services. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
