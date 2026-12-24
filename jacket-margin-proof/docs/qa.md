# Jacket Margin Proof: actual verification checklist

Target existing scenario plus independent example. The original six functional tests remain unchanged. New example target is `#result` → **4800 mm²** after the actions below.

1. Value `#width` with value `100`.
2. Value `#height` with value `80`.
3. Value `#trim` with value `10`.

### Additional manual boundary case

Set width100, height80, trim10: 4800 mm². Reduce width20 at trim10: invalid.

Width and height each subtract twice the same trim; positive remaining sides required before area.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
