# Catalog Card Grid

![Original original Catalog Card Grid illustration](assets/catalog-card-grid.webp)

Arrange fictional catalog card proof in rectangular grid.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Integer row and column dimensions, product determines card count and row-major labels.

## Worked practice

Choose four columns and three rows, twelve cards. Both one yields one.

The independently executable example applies this sample from a fresh document:

1. Value `#cols` with value `4`.
2. Value `#rows` with value `3`.

Expected output: **12 CARDS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. The original six component runtime and their functional tests remain byte-identical. The gallery inventory expectations were accurately corrected; new tests augment old coverage. Explicitly approved local chapter-card and directory tally expectations now reflect the 25-control edition; new fixtures augment, not replace, original functional tests.

## Accessibility and boundary

Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `catalog-card-grid/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./catalog-card-grid --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-yume-catalog-card-grid-0.1.0.tgz --ignore-scripts
```

Package and registry verification are pending and were deliberately not run in this source-only candidate. After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/yume-catalog-card-grid@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. In this illustrated source checkout, preserve the component HTML, CSS, JavaScript and relative asset directory. Its existing private package manifest includes that artwork and is not an approved public code-only artifact. The proposed code-only distribution must omit original raster artwork, use an independently authorized neutral decoration where the host requires one, and verify the resulting paths and exact archive before publication. Do not attempt public npm publication. The existing runtime is a classic DOM script, not an importable framework module; the included selector types document the DOM contract, and this baseline manifest has no automatic main, exports, or types entrypoint.
