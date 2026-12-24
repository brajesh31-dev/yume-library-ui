# Archive Caption Notes: working usage tutorial

Add, remove and restore purely fictional decorative paper captions.

Local sample caption records, increasing ID, trimmed text; removed full object pushed history and restored in ID order.

Add Moon paper, remove ID2, undo returns two captions. Empty caption rejects.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#add`.
2. Named `Remove 2`.
3. Click `#undo`.

Expected `#summary` = **2 CAPTIONS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
