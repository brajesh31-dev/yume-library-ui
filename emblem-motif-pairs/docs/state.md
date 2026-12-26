# Emblem Motif Pairs: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Fixed six motif cards; first and second reveal, mismatch clears when next action, matched set persists, reset restores all.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1/3 PAIRS.

Open Card1 and Card4 to match Leaf; one pair. Reset zero.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

A mismatched pair remains visible and disabled until another enabled card is selected. That next action hides both mismatched cards and begins a new pair. Matched cards stay revealed and disabled; there is no timeout-based automatic hide.

### Input targets

- `#reset` — button ; declared attributes {}

### Output targets

- `#emblem-motif-pairs` (main)
- `#story-line` (span)
- `#summary` (strong)
- `#cards` (div)
- `#status` (p)

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
