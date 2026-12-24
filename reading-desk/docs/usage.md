# Reading Lamp: working usage tutorial

Set local font, size, spacing, width and paper display.

Local display settings control CSS variables/properties for fixed original sample text. Size, spacing, width, type family and theme are independent; restore returns original choices.

Set sample size24 and observe 24 px output. Restore page to default18. Do not supply protected text.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#size` with value `24`.

Expected `#size-out` = **24 px**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Original sample reading display only; no protected text, reading logs or external data.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
