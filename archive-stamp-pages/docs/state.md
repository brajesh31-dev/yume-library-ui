# Archive Stamp Pages: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Eight optional motif cells, toggle add/clear, full board snapshot before each change; undo restores previous eight states.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1/8 MARKED.

Stamp page1 Leaf and page2 Moon; undo returns exactly one stamped.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#motif` — select ; options Leaf, Moon, Bird
- `#undo` — button ; declared attributes {"disabled": null}

### Output targets

- `#archive-stamp-pages` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#pages` (div)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
