# Reading Lamp: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Set sample size24 and observe 24 px output. Restore page to default18. Do not supply protected text.

The expected independent fixture result is 24 px; inspect `#size-out` after native events. Model: Local display settings control CSS variables/properties for fixed original sample text. Size, spacing, width, type family and theme are independent; restore returns original choices.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of the original component WebP and actual scroll width. For the separate code-only edition, no HTML, WebP or neutral replacement artwork ships; inspect the consumer-provided compatible markup, loaded stylesheet and actual geometry instead. Do not remove labels, disabled states or focus outlines just to fit a layout. Native inputs and textual display size, accessible layout requires later browser checks.

**Local export limit:** Original sample reading display only; no protected text, reading logs or external data. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
