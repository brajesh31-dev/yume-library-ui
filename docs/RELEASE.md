# Code-only release and registry process

## Preserve the source edition

The audited baseline 49a8bbe contains 25 independently working source controls and 26 original WebP, with 26 private illustrated manifests including root. Current maintenance does not expand the catalog or modify original runtime/artwork, nor does it alter the frozen historical directory record. An existing full-source archive and Pages deployment are not code-only distribution artifacts. The MIT license applies to original software only; preserve existing [rights notice](../NOTICE.md).

## Candidate artifact inventory

The distribution plan is a distinct, reviewed allowlist of eligible original software. Candidate package coordinates retain the original manifest names and version 0.1.0 where eligibility is confirmed: root @brajesh31-dev/yume-library-ui and the independent names in [catalog](../catalog.json). Names in documentation are conditional until actual eligible publication. The forthcoming `docs/DISTRIBUTION.md` will state the exact allowlist, eligible archive list, package entrypoints and verifications. The planned payload is exact eligible chapter JavaScript, CSS and TypeScript declarations (`types/component.d.ts` in the source folder), plus reviewed package metadata/notices. Exclude all chapter and gallery HTML, WebP, any artwork or neutral replacements, protected media, unrelated dependencies, credentials and real user exports. Do not merely flip private source manifests or reuse the full-source archive. Code-only consumers supply compatible authorized markup; no standalone illustrated page is promised.

Each reviewed archive needs a stable filename, manifest version/name, exact file inventory, SHA256 and npm SHA512 integrity. Use SHA256SUMS and packages.json or equivalent verified inventory, with source commit and artifact provenance. Independently inspect packaged contents, safe entrypoints and install exact tarball files in clean offline directories. Keep original-source attribution and licenses. Verify relevant actual source and packaged integration behavior separately; do not claim full illustrated experience from software-only files.

## Evidence and publication

A release candidate requires current source contracts, security review/advisory evidence, actual browser/Pages results, and exact code-only archive install/integrity verification. Current deployment and archive results must identify commit/run/time and actual outputs. If hosted checks cannot run, report the blocker and do not claim success.

After authorization, use an immutable actual release tag and attach only the exact verified original-code-only artifacts and their manifests/checksums. Never overwrite an existing tag or package version with different bytes. GitHub automatically generated source ZIP/tar archives are repository snapshots and can include existing illustrated material; they are not the explicit code-only attachments.

GitHub Packages publication is separate from GitHub Releases. Confirm eligible scope, exact account, visibility, package access and allowed billing before dispatch. Publisher must verify archive identity/integrity, refuse mismatching existing versions, and target only https://npm.pkg.github.com. Treat actual registry response, version/integrity readback and access as publication evidence. A local archive, release attachment or source manifest does not prove registry publication. Use reviewed minimal workflow permissions and no credential logging. No actual npmjs.org submission, optional purchase or credential exposure is authorized. If no verified package exists, retain the conditional commands and state the precise blocker.

See [installation](INSTALLATION.md), [dependency policy](DEPENDENCIES.md), [testing](TESTING.md), [governance/runbook](MAINTAINERS.md) and [security](../SECURITY.md).

## Verified v0.1.0 distribution evidence

The pinned source commit `c0ceebc079ef2464568027b50ff099c927b07a4d` passed premium source/type, gallery/Pages, installed-package browser and default CodeQL checks. All 26 public GitHub Packages and 26 named preview releases were verified, with 78 attachments matching size and SHA-256. The [scope-specific inventory](STAGING-INVENTORY.md) records all 78 offline-installed code-only archives, including 52 public npm archives prepared but not submitted. Existing artwork and gallery markup remain outside the package payload. Direct CDN verification remains deferred.
