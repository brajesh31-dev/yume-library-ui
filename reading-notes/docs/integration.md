# Margin Notes: standalone embedding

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

### Real interaction integration

Local fictional notes array with monotonic IDs and separate editing state; search filters visible entries, add/edit/remove/undo retain modeled data; explicit export only.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#count` against 0 / 2 NOTES. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Imaginary sample notes only, no actual reading records, protected excerpts or external services. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
