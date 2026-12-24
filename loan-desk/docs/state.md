# Loan Slip: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Fixed invented books, local map of sample loans, and date addition on UTC midnight. Return removes one object, undo restores; available options derived from map.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#count` and value 1 / 4 LOANS.

Use imaginary date 2028-02-25 and seven days, create model loan; one of four loan records. Return and undo.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#book` — select ; declared attributes {}
- `#date` — input date; declared attributes {"type": "date", "value": "2026-01-03"}
- `#days` — select ; options 7, 14, 21
- `#checkout` — button submit; declared attributes {"type": "submit"}
- `#undo` — button button; declared attributes {"type": "button"}
- `#download` — button button; declared attributes {"type": "button"}

### Output targets

- `#loans` (main)
- `#speech` (figcaption)
- `#form` (form)
- `#status` (p)
- `#count` (span)
- `#slips` (div)

A date toy exercise, not real loans, reservations, readers or library services. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
