# Ribbon Mark: actual verification checklist

Target existing scenario plus independent example. The original six functional tests remain unchanged. New example target is `#progress-text` → **25.0% READ** after the actions below.

1. Value `#total` with value `200`.
2. Value `#current` with value `50`.

### Additional manual boundary case

Set total200 current50; read 25.0% READ; use only imaginary progress.

Current modeled page divided by bounded total produces percentage. Saved snapshot includes fictional title and page, restored by named action. Clamp when total falls below current.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Explicit page fields, count and percentage. Native named save/restore controls.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
