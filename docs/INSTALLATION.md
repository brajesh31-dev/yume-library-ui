# Installation, local and code-only editions

The maintained source edition contains 25 existing independent controls, 26 original illustrations and 26 private package manifests. No extra controls are introduced by release preparation. The full illustrated source, local illustrated archives and separate code-only archives are distinct delivery forms.

## Illustrated source gallery

Obtain the authorized source and serve the repository root over loopback HTTP:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open the local gallery or a chapter folder for its standalone implementation. Keep relative markup/script/style/assets intact; fixture-backed examples need same-origin HTTP. No account or runtime dependency is needed. Each component uses its own document and local state, so a chapter iframe is preferable to injecting multiple scripts into one DOM. See [architecture](ARCHITECTURE.md) and [examples](EXAMPLES.md).

## Local illustrated source archive

The root and all 25 illustrated manifests are private to prevent accidental registry publication. Private does not prevent local packing. Use the manifest allowlist and install the actual produced archive in a fresh temporary directory, offline and without lifecycle scripts. For example, from repository root:

```sh
npm pack ./shelf-index --offline --ignore-scripts --pack-destination /tmp
# In a separate empty test directory:
npm install --offline --ignore-scripts /tmp/brajesh31-dev-yume-shelf-index-0.1.0.tgz
```

This archive includes existing illustrated source and is not suitable for code-only publication. The existing [source archive gate](../tools/verify-pack.sh) requires original chapter artwork, HTML, JS, CSS, docs and license files. Passing it does not establish separate code-only eligibility or registry availability.

## Original-code-only edition

A separate reviewed staging process must produce an explicit allowlist of eligible original-software files. The planned names and version are those in [catalog](../catalog.json) (25 component coordinates) and [root manifest](../package.json) (umbrella), at 0.1.0, subject to provenance, integrity and publication review. Consult the forthcoming `docs/DISTRIBUTION.md` for the exact eligible list, archive inventory and installation instructions; not every source manifest is automatically eligible. The intended code-only archive contains exact original chapter JavaScript, CSS and TypeScript declarations (`types/component.d.ts` in the source chapter), with reviewed package metadata and software notices. It does not contain either chapter or gallery HTML, WebP, artwork, neutral SVG replacements, protected media or user exports. Supply your own authorized compatible native markup and any art, following the actual package README and source-specific selector contract; a script expecting a chapter root and local IDs cannot be loaded into arbitrary HTML as a custom element.

After the maintainer verifies and publishes the exact code-only release/package, use the actual downloadable tarball, verify published checksum/integrity and install offline in a clean context. Do not repack the existing artwork-bearing source as a substitute. For GitHub Packages, authenticate with appropriately scoped access for the package visibility and account, without writing credentials into the repository. Example **conditional** registry command:

```sh
npm install @brajesh31-dev/yume-shelf-index@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The component README commands and the umbrella command in the root README are coordinates only, not proof of publication. Check actual package name/version/visibility, never silently substitute npmjs.org, and avoid sending credentials to an alternate registry. No public npm submission is represented. If no published artifact has been independently verified, use the source gallery/local source archive under its rights boundary instead.

See [release](RELEASE.md), [dependency policy](DEPENDENCIES.md), [testing](TESTING.md) and [notice](../NOTICE.md).
