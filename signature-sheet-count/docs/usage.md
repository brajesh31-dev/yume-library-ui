# Signature Sheet Count: working usage tutorial

Calculate whole toy booklet signatures and blank paper slots.

Ceiling division returns signature count, allocated slots minus requested page count gives blanks. Positive enumerated divisor.

Set 21 pages, choose eight per signature, three signatures and three blanks. Sixteen pages with eight yields two and zero.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#pages` with value `21`.
2. Value `#per` with value `8`.

Expected `#result` = **3 signatures / 3 blanks**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
