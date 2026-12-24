# Archive Label Plate Fit: working usage tutorial

Check whether sample paper label fits a plate with optional rotation.

Fixed toy plate40×65, width and height orientation swaps when rotated; both inclusive limits required.

Default60×30 does not fit; rotate to30×60 fits. Increase original width70, rotated height70 invalid.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#rotate`.

Expected `#result` = **Fits plate**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
