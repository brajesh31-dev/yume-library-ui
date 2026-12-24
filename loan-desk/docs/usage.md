# Loan Slip: working usage tutorial

Create a fictional loan with calculated due date, return and undo.

Fixed invented books, local map of sample loans, and date addition on UTC midnight. Return removes one object, undo restores; available options derived from map.

Use imaginary date 2028-02-25 and seven days, create model loan; one of four loan records. Return and undo.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#date` with value `2028-02-25`.
2. Value `#days` with value `7`.
3. Named `Create model loan`.

Expected `#count` = **1 / 4 LOANS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. A date toy exercise, not real loans, reservations, readers or library services.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
