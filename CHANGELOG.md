# Changelog

All notable changes to this project are documented in this file.

## [v1.2.0] · 2026-12-11

### Added
- **Bilingual Companion Documentation Site (`https://dohwanyeo.github.io/V2Ray/`)**: Built with Astro and Tailwind CSS v4 featuring instant dark/light theme switching, interactive command & custom-port builder, 3-lane Nginx traffic isolation packet simulator, 8 in-depth bilingual guides (`VMess + WS + TLS Camouflage`, `$1 NameSilo & $0 deSEC Setup`, `v2rayNG / v2rayN / Shadowrocket Client Matrix`, `11-Gate Self-Healing & Zero-Retention AI`), static `install.sh` mirror, structured JSON-LD (`SoftwareApplication`, `HowTo`, `TechArticle`, `FAQPage`, `BreadcrumbList`), `hreflang` XML sitemap, Markdown twins, and `llms.txt`.

## [v1.1.0] · 2026-12-11

### Added
- **Mode 4 Anti-Probe Production Stack**: Automated deployment of `V2Ray v5 (VMess AEAD, alterId: 0)` over local loopback WebSocket behind Nginx TLS 1.2/1.3 with `ssl_reject_handshake on` bare-IP protection, non-WebSocket `404` path guard, live open-access academic website reverse-proxy camouflage, and kernel TCP BBR congestion control.
- **Dual-Track Zero-Friction Domain Wizard (`scripts/domain_wizard.py`)**:
  - **Track A (NameSilo / Cloudflare API)**: Lists account domains, purges default registrar parking A/CNAME records automatically, binds VPS public IPv4, and issues Let's Encrypt ECC P-256 certificates.
  - **Track B (deSEC.io Foundation Free Domain)**: Terminal email registration with automatic 5-second activation polling, permanent renewal token provisioning, and port-80-independent DNS-01 TLS issuance.
- **11-Gate Deterministic Doctor & Auto-Heal (`scripts/v2ray_ctl.py`)**:
  - `v2ray-ctl doctor` audits UTC clock drift (< 60s), TCP BBR, DNS IPv4 alignment, ECC certificate validity, loopback process isolation, Nginx syntax, bare-IP TLS handshake rejection, academic camouflage `HTTP 200`, non-WebSocket `404` probe guard, WebSocket `101` upgrade, and 15-minute `systemd` self-healing timer.
  - `v2ray-ctl fix` performs idempotent repairs including automatic dynamic VPS IPv4 DNS synchronization.
  - `v2ray-ctl chat` integrates US AWS zero-retention uncensored inference with mandatory local UUID/token redaction, strict read-only + `fix` command allowlist, post-fix 11/11 re-verification, and offline fallback knowledge base.
- **Bilingual Swiss-Grid Adaptive Documentation**: Dark/light adaptive `<picture>` architecture blueprints, 0-to-5 beginner checklist, and ShellCheck-verified CI pipeline.
