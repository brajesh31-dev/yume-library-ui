# Pagination Proof: actual verification checklist

Target existing scenario plus independent example. The original six functional tests remain unchanged. New example target is `#result` → **17–21** after the actions below.

1. Value `#total` with value `21`.
2. Value `#per` with value `8`.
3. Value `#group` with value `3`.

### Additional manual boundary case

Choose total21, per8, group3: 17–21. Group4 reports no such group.

One-indexed group start=(i−1)p+1, end limited to total; group beyond available pages invalid.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
