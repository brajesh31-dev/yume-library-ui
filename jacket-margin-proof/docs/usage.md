# Jacket Margin Proof: working usage tutorial

Calculate usable cover rectangle after symmetric paper trim.

Width and height each subtract twice the same trim; positive remaining sides required before area.

Set width100, height80, trim10: 4800 mm². Reduce width20 at trim10: invalid.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#width` with value `100`.
2. Value `#height` with value `80`.
3. Value `#trim` with value `10`.

Expected `#result` = **4800 mm²**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
