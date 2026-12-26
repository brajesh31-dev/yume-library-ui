# Archive Caption Notes: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Local sample caption records, increasing ID, trimmed text; removed full object pushed history and restored in ID order.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 2 CAPTIONS.

Add Moon paper, remove ID2, undo returns two captions. Empty caption rejects.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Adding a caption leaves the input text in the field, so a repeated Add click can create another record with a new ID. Undo restores only the most recent deletion and sorts by numeric ID. An empty trimmed caption sets status Enter sample caption and does not create a record; a later successful redraw does not explicitly reset that status. Use actual caption count and rows rather than stale status alone.

### Input targets

- `#caption` — input ; declared attributes {"maxlength": "40", "value": "Moon paper"}
- `#add` — button ; declared attributes {}
- `#undo` — button ; declared attributes {"disabled": null}

### Output targets

- `#archive-caption-notes` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#list` (div)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
