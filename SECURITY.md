# Security

The root portfolio is a static site. Its response headers and root-page Content
Security Policy are defined in `staticwebapp.config.json`; the policy permits
only hashed inline scripts and the consent-gated Google Analytics loader.

The repository also contains nested applications with independent runtime and
deployment requirements. The root-page CSP is intentionally scoped to `/` and
`/index.html` so it does not silently break those applications.

Report suspected vulnerabilities privately to the repository maintainers
through GitHub. Include affected paths, reproduction steps, and impact; avoid
publishing sensitive details before a fix is available.
