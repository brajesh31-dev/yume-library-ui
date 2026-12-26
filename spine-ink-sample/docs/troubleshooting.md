# Spine Ink Sample: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: At 50%, RGB110,91,88; quarter RGB75,72,82. Endpoints exact.

The expected independent fixture result is RGB 75, 72, 82; inspect `#rgb` after native events. Model: Linear interpolation of three independent 8-bit sample channels, round nearest integer at bounded fraction.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of the original component WebP and actual scroll width. For the separate code-only edition, no HTML, WebP or neutral replacement artwork ships; inspect the consumer-provided compatible markup, loaded stylesheet and actual geometry instead. Do not remove labels, disabled states or focus outlines just to fit a layout. Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.

**Local export limit:** Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
