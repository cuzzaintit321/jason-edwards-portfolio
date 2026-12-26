# Jason Edwards | IT & Linux Portfolio

[![Automated checks](https://github.com/cuzzaintit321/jason-edwards-portfolio/actions/workflows/sitemap-check.yml/badge.svg)](https://github.com/cuzzaintit321/jason-edwards-portfolio/actions/workflows/sitemap-check.yml)

![Portfolio](portfolio-cover.png)

## Engineering overview

A static engineer portfolio emphasizing systems administration, infrastructure, automation and independent software projects. The source includes search metadata, deployable HTML, downloadable resumes and an opt-in analytics integration; the public site is the presentation layer, not a software backend.

**Source map**

- [`index.html`](index.html) — Portfolio landing page.
- [`projects`](projects) — Project pages.
- [`sitemap.xml`](sitemap.xml) — Search discovery.
- [`portfolio-analytics.js`](portfolio-analytics.js) — Consent-aware analytics.
- [`install-analytics.py`](install-analytics.py) — Analytics installation utility.

## About

My personal IT and Linux engineering portfolio showcasing
systems administration, infrastructure engineering,
automation, networking, and technical projects.

Live Website: https://jasonpauledwards.com

## Technologies

- Ubuntu Linux
- Docker
- Caddy Web Server
- HTML5, CSS3, JavaScript
- HTTPS / TLS
- DNS and custom domain configuration
- Git and GitHub

## Infrastructure

The website is self-hosted on my Ubuntu Linux server
using Docker and Caddy.

Caddy handles HTTPS and serves the portfolio through
my custom domain.

The root portfolio uses the Azure Static Web Apps configuration for browser
security headers and a hash-based Content Security Policy. The nested BeepNado
site and other applications are not covered by the root route's CSP.

## Features

- Responsive portfolio website
- Featured technical projects
- Professional experience
- Downloadable resumes
- Search engine optimization
- Custom domain and HTTPS

## Author

Jason Edwards

Website: https://jasonpauledwards.com

GitHub: https://github.com/cuzzaintit321

## License

All rights reserved unless otherwise stated.

## Portfolio analytics
The public portfolio uses optional GA4 (`G-VCZ38BN90D`) after consent. Explicit events: page_view, resume_click, project_click, contact_click. These measure clicks, not completed downloads, contacts, or hiring outcomes. No email/phone values or URL query strings are deliberately sent. Disable Enhanced measurement for this stream to avoid automatic duplicate or sensitive-link events. The installer `python3 install-analytics.py ~/portfolio/site` updates only the portfolio index and two analytics assets, preserving local changes and backing up the original. It does not modify the nested BeepNado website or any private app.

## Commercial Licensing

Original proprietary material is reserved to Jason Paul Edwards. Commercial use, redistribution, resale and white-label licensing require prior written authorization and agreed licensing fees, except where existing licenses, applicable law or GitHub terms permit otherwise. Third-party materials retain their respective licenses.

For pricing and licensing inquiries, visit [jasonpauledwards.com](https://jasonpauledwards.com/). See [LICENSE](LICENSE) for applicable terms.
