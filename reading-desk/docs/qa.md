# Reading Lamp: actual verification checklist

Target existing scenario plus independent example. The original six functional tests remain unchanged. New example target is `#size-out` → **24 px** after the actions below.

1. Value `#size` with value `24`.

### Additional manual boundary case

Set sample size24 and observe 24 px output. Restore page to default18. Do not supply protected text.

Local display settings control CSS variables/properties for fixed original sample text. Size, spacing, width, type family and theme are independent; restore returns original choices.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native inputs and textual display size, accessible layout requires later browser checks.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
