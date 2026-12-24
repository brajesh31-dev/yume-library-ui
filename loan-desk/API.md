# Loan Slip: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#book` — select ; declared attributes {}
- `#date` — input date; declared attributes {"type": "date", "value": "2026-01-03"}
- `#days` — select ; options 7, 14, 21
- `#checkout` — button submit; declared attributes {"type": "submit"}
- `#undo` — button button; declared attributes {"type": "button"}
- `#download` — button button; declared attributes {"type": "button"}

- `#loans` (main)
- `#speech` (figcaption)
- `#form` (form)
- `#status` (p)
- `#count` (span)
- `#slips` (div)

## Model and exact expected fixture

Fixed invented books, local map of sample loans, and date addition on UTC midnight. Return removes one object, undo restores; available options derived from map.

Use imaginary date 2028-02-25 and seven days, create model loan; one of four loan records. Return and undo.

`#count` should read 1 / 4 LOANS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). A date toy exercise, not real loans, reservations, readers or library services.

Accessibility: Native date and duration controls with explicit local count; named return and undo.
