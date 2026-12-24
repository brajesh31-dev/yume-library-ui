# Dependency protection and review

All 26 production manifests have zero runtime dependencies. Development-only Playwright is pinned with integrity in tools/test-runtime. Install from the lock with npm ci, audit the exact lock and use the official browser distribution. A current zero-vulnerability result is point-in-time evidence, not a guarantee.

Keep Dependabot alerts, security updates and private vulnerability reporting enabled wherever available; verify repository settings independently. Review legitimate automated security fixes and version-update proposals promptly, run relevant tests and merge verified repairs through the repository’s normal review process. The one-maintained-main preference applies to our source delivery history, not suppressing protective security-update branches or pull requests. Do not weaken security automation to enforce a branch-count preference.

A future reviewed current advisory check complements actual remediation; no new audit workflow or live audit was run in this source-only candidate. If an advisory affects a locked package, evaluate impact, select a supported fixed version with verified integrity and rerun all browser and package checks. Do not publish a vulnerable candidate or claim a browser install passed if its official download failed. No local token files, node_modules, browser binaries or npm caches belong in source.

See [verification](TESTING.md), [security](../SECURITY.md), [threat model](THREAT_MODEL.md).
