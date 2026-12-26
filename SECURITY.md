# Security policy

## Supported versions

The current maintained **source** line is 0.1.x; the 25 independent controls and the root manifest identify version 0.1.0. The default branch is `main`; fixes must be assessed and tested against it. A manifest version does not establish a public release or registry package. Check the actual release listing and code-only inventory for published, eligible versions and integrity evidence.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/yume-library-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. See [threat model](docs/THREAT_MODEL.md) and [dependency maintenance](docs/DEPENDENCIES.md).
