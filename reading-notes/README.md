# Margin Notes

![Original original Margin Notes illustration](assets/margin-writer.webp)

Write, edit, search and export fictional sample notes.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Local fictional notes array with monotonic IDs and separate editing state; search filters visible entries, add/edit/remove/undo retain modeled data; explicit export only.

## Worked practice

Search nonexistent fictional sample for zero of two notes; clear to restore both. Never use real private reading notes.

The independently executable example applies this sample from a fresh document:

1. Value `#search` with value `nonexistent sample`.

Expected output: **0 / 2 NOTES** from `#count`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. The original six component runtime and their functional tests remain byte-identical. The gallery inventory expectations were accurately corrected; new tests augment old coverage. Explicitly approved local chapter-card and directory tally expectations now reflect the 25-control edition; new fixtures augment, not replace, original functional tests.

## Accessibility and boundary

Named editor actions and text count provide state independent of art.

Imaginary sample notes only, no actual reading records, protected excerpts or external services. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `reading-notes/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./reading-notes --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-yume-reading-notes-0.1.0.tgz --ignore-scripts
```

Package and registry verification are pending and were deliberately not run in this source-only candidate. After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/yume-reading-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. In this illustrated source checkout, preserve the component HTML, CSS, JavaScript and relative asset directory. Its existing private package manifest includes that artwork and is not an approved public code-only artifact. The proposed code-only distribution must omit original raster artwork, use an independently authorized neutral decoration where the host requires one, and verify the resulting paths and exact archive before publication. Do not attempt public npm publication. The existing runtime is a classic DOM script, not an importable framework module; the included selector types document the DOM contract, and this baseline manifest has no automatic main, exports, or types entrypoint.
