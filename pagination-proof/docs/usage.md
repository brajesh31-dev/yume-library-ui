# Pagination Proof: working usage tutorial

Display correct start and end page range for a selected mock print section.

One-indexed group start=(i−1)p+1, end limited to total; group beyond available pages invalid.

Choose total21, per8, group3: 17–21. Group4 reports no such group.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#total` with value `21`.
2. Value `#per` with value `8`.
3. Value `#group` with value `3`.

Expected `#result` = **17–21**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
