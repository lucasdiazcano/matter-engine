# Security policy

Matter Engine is a public research prototype, designed to run locally.
It does not implement a hardened hosted service, authentication, access
control or a production multi-tenant deployment. Keep development and
preview servers on loopback; do not expose them to the network.
Never run unreviewed code or installation scripts from forks, pull
requests, experiment assets or user-supplied instructions.

## Reporting a vulnerability

Use [Report a vulnerability](https://github.com/lucasdiazcano/matter-engine/security/advisories/new)
to submit a private security advisory. Include a minimal reproducible
description, affected revision and impact. Please do not post credentials,
personal information, live secrets, or exploit details in public issues.
If you discover a leaked credential, revoke or rotate it immediately;
removing a file from a Git branch does not revoke it or remove old copies.

## Supported development revisions

Security maintenance covers the default branch and the latest explicitly
maintained laboratory checkpoint. Historical experiment branches are
research records, not supported releases; they may contain outdated
development dependencies. Review and update dependencies before running
a historical checkout. Do not treat a successful synthetic experiment as
a security certification.

For a clean local checkout, use a supported Node.js version from
`package.json`, install the committed lockfile with
`npm ci --ignore-scripts`, and run `npm audit --audit-level=high`.
Check dependency install scripts explicitly before enabling them.
Keep .env files, API keys, private keys, local profiles, project outputs,
unpublished data and personal information out of version control.
Secrets are not required for the local laboratory.

## Research-only dependencies

Experimental Python requirements are not part of the default JavaScript
runtime. Run only trusted synthetic fixtures, never user-supplied
VTK files or image expressions. Keep Python environments per experiment.
The known Pillow ImageMath advisory
[GHSA-rr9w-vmjp-9cg9](https://github.com/advisories/GHSA-rr9w-vmjp-9cg9)
has no fixed released version in the checked registry as of 2026-12-23;
the checked-in experiment sources do not use ImageMath. Do not use that
API or evaluate untrusted expressions. Monitor the advisory for an
updated version. This mitigation is not equivalent to a patched package.

Never put secret or private material in Vite's `public/` directory:
public assets are served as-is.
