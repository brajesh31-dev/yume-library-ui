# Spine Ink Sample: working usage tutorial

Interpolate three-channel digital spine color between two fixed swatches.

Linear interpolation of three independent 8-bit sample channels, round nearest integer at bounded fraction.

At 50%, RGB110,91,88; quarter RGB75,72,82. Endpoints exact.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#mix` with value `25`.

Expected `#rgb` = **RGB 75, 72, 82**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
