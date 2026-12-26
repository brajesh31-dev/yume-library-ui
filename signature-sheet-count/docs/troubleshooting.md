# Signature Sheet Count: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Set 21 pages, choose eight per signature, three signatures and three blanks. Sixteen pages with eight yields two and zero.

The expected independent fixture result is 3 signatures / 3 blanks; inspect `#result` after native events. Model: Ceiling division returns signature count, allocated slots minus requested page count gives blanks. Positive enumerated divisor.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** for the illustrated source, verify decode of the original component WebP and actual scroll width. For the separate code-only edition, no HTML, WebP or neutral replacement artwork ships; inspect the consumer-provided compatible markup, loaded stylesheet and actual geometry instead. Do not remove labels, disabled states or focus outlines just to fit a layout. Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.

**Local export limit:** Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
