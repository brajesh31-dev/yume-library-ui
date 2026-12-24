# Margin Notes: design and responsive state

The fictional walnut paper desk uses cream paper, indigo ink, burgundy and brass accents. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#39352f`
- `--paper`: `#f4ebd6`
- `--walnut`: `#665041`
- `--burgundy`: `#874d58`
- `--moss`: `#637b66`
- `--lilac`: `#a5a0bc`

### Local model and visual caveat

Local fictional notes array with monotonic IDs and separate editing state; search filters visible entries, add/edit/remove/undo retain modeled data; explicit export only.

Named editor actions and text count provide state independent of art.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep neutral distribution separate from fan-inspired source.
