# Spine Ink Sample

![Original original Spine Ink Sample illustration](assets/spine-ink-sample.webp)

Interpolate three-channel digital spine color between two fixed swatches.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Linear interpolation of three independent 8-bit sample channels, round nearest integer at bounded fraction.

## Worked practice

At 50%, RGB110,91,88; quarter RGB75,72,82. Endpoints exact.

The independently executable example applies this sample from a fresh document:

1. Value `#mix` with value `25`.

Expected output: **RGB 75, 72, 82** from `#rgb`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. The original six component runtime and their functional tests remain byte-identical. The gallery inventory expectations were accurately corrected; new tests augment old coverage. Explicitly approved local chapter-card and directory tally expectations now reflect the 25-control edition; new fixtures augment, not replace, original functional tests.

## Accessibility and boundary

Native labeled controls and explicit textual feedback work independently of decorative illustration; keyboard focus and layout need browser verification.

Fictional local library stationery only; no actual reading history, loan, personal record, protected text or external service. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `spine-ink-sample/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./spine-ink-sample --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-yume-spine-ink-sample-0.1.0.tgz --ignore-scripts
```

Package and registry verification are pending and were deliberately not run in this source-only candidate. After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/yume-spine-ink-sample@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. In this illustrated source checkout, preserve the component HTML, CSS, JavaScript and relative asset directory. Its existing private package manifest includes that artwork and is not an approved public code-only artifact. The proposed code-only distribution must omit original raster artwork, use an independently authorized neutral decoration where the host requires one, and verify the resulting paths and exact archive before publication. Do not attempt public npm publication. The existing runtime is a classic DOM script, not an importable framework module; the included selector types document the DOM contract, and this baseline manifest has no automatic main, exports, or types entrypoint.
