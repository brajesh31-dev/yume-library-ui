# Yume Library: verified version 0.1.0 distribution inventory

This inventory records exact original-code archives built from source commit `c0ceebc079ef2464568027b50ff099c927b07a4d`, using Node 24.24.0 and npm 11.21.3. It is not a claim that public npm staging or publication has occurred.

| Channel | Exact archives | Verified state |
|---|---:|---|
| [GitHub Packages](STAGING-GITHUB.md) | 26 | Public, 25 controls and umbrella |
| [Public npm personal scope](STAGING-NPM-PERSONAL.md) | 26 | Prepared locally, not submitted |
| [Public npm organization scope](STAGING-NPM-ORG.md) | 26 | Prepared locally, not submitted |

The three scope-specific inventories give exact package names, versions, archive filenames, SHA-256, npm SHA-1 and npm integrity. The 78 archives were installed offline and 450 original JS, CSS and declaration byte comparisons matched. The individually named 25 releases and umbrella preview are public on the [release page](https://github.com/brajesh31-dev/yume-library-ui/releases). All 78 attachments (tarball, evidence JSON and checksum file per release) matched exact expected SHA-256 digests and sizes. The [publication run](https://github.com/brajesh31-dev/yume-library-ui/actions/runs/51987501752) completed all 27 jobs successfully. The registry lists all 26 public packages associated with this repository.

## Reproduction and verification

1. Check out the pinned source commit, not the documentation-only follow-up.
2. Follow [distribution](DISTRIBUTION.md) for the exact scope and archive build instructions.
3. Compare each archive with its scope-specific table before use. Use the individual release evidence JSON to verify source path and file digests.
4. GitHub automatically generated source archives are not these original-code-only attachments. The packages exclude gallery/example markup and fan-inspired artwork.
5. For npm staging, wait for the owner to resume registry submissions and use the normal approval and 2FA process. No public npm upload or CDN verification is claimed.

See [release procedure](RELEASE.md), [test evidence](TESTING.md) and [security](../SECURITY.md).
