# Pagination Proof: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Choose total21, per8, group3: 17–21. Group4 reports no such group.

The expected independent fixture result is 17–21; inspect `#result` after native events. Model: One-indexed group start=(i−1)p+1, end limited to total; group beyond available pages invalid.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of the original component WebP and actual scroll width. For the separate code-only edition, no HTML, WebP or neutral replacement artwork ships; inspect the consumer-provided compatible markup, loaded stylesheet and actual geometry instead. Do not remove labels, disabled states or focus outlines just to fit a layout. Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.

**Local export limit:** Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
