# Code-only release and registry process

Original illustrated source is private in npm package manifests. A future reviewed staging tool should produce independently installable neutral code-only archives, SHA256SUMS and packages.json including SHA512 integrity. Each archive must omit illustrated raster artwork. The original source and neutral staged UI both require actual browser checks before release.

A future explicitly authorized release workflow must gate source contracts, current security audit, actual browser and package QA, then create a version tag without overwrite and attach verified original-code-only archives and manifests. No such release workflow is activated in this candidate. GitHub automatically generated source archives may contain the existing fan artwork; only the explicit tarball attachments are the code-only distributions.

Any future GitHub Packages publication requires explicit manual confirmation on main and user-approved scope, account quota and visibility. Publisher verifies exact archive integrity, refuses mismatching existing versions and targets only https://npm.pkg.github.com. Standard public runner use and actual billing must be verified. Never publish to npmjs.org, expose credentials or authorize purchases. Local packages and a passing static suite are not proof of publication.

Review [installation](INSTALLATION.md), [dependency policy](DEPENDENCIES.md) and [test procedure](TESTING.md). Keep security protections intact.
