# Changelog

All notable changes to this project are documented in this file.

## [v1.5.2] · 2026-12-31

### Added
- **Opt-in 8-field sanitized failure reporting (`install.sh` and `v2ray-ctl doctor` / `fix`)**: when installation or a health check fails inside an interactive TTY (`/dev/tty` openable), the CLI prints a locally sanitized 8-field JSON payload (`schema_version`, `project`, `version`, `platform_or_distro`, `arch`, `step_code`, `error_class`, `error_line_normalized`) and prompts `[y/N]` with a 20-second read timeout defaulting to `N`. Normal operation, `curl ... | bash` pipes, `cron` jobs, `systemd` timers, and non-interactive `V2RAY_DOMAIN` / `--domain` runs send zero telemetry (`docs/PRIVACY.md`).
- **Structured diagnostic Issue intake and automated playbook triage**: added `.github/ISSUE_TEMPLATE/01-diagnostic-report.yml`, deterministic bilingual diagnostic playbooks covering common deployment and client connectivity failures (cloud firewall TCP 80/443 blocks, VMess AEAD 60-second UTC clock drift, Cloudflare CDN Orange-Cloud WebSocket 443 failover, registrar parking DNS records, Windows residual system proxy settings, and router outbound JSON compatibility), and Draft PR verification gates.
- **Academic software citation metadata (`CITATION.cff` and `.zenodo.json`)**: added Citation File Format `1.2.0` and Zenodo DataCite archival metadata linking the canonical documentation portal (`https://v2ray.now/`), protocol engineering specifications (`https://dohwanyeo.github.io/V2Ray/`), and core IETF transport standards (`RFC 8446`, `RFC 6455`, `RFC 8555`, `RFC 6066`).

## [v1.5.1] · 2026-12-30

### Added
- **Client JSON in `v2ray-ctl info`**: some router plugins have a "use JSON config" box that refuses `vmess://` links. The node details now include ready-to-paste JSON, with the server IP as the address when the domain resolves straight to the server. Two layouts are printed because no single one starts everywhere: V2Ray and Xray up to 26.11.9 take the classic `vnext` layout, while Xray 26.12.22 refuses it and needs the flat one.

### Fixed
- **Certificate request failed with `403` on hardened systems**: with a default umask of `027` or `077` the ACME folder was created unreadable for Nginx. The installer and `v2ray-ctl` now set their own umask, and running the installer again repairs what an earlier failed install left behind: the ACME folder is made readable again, the core's `config.json` gets the permissions of a clean install, and the systemd start limit hit by the failing core is cleared before the restart.

## [v1.5.0] · 2026-12-30

### Added
- **Old and new clients on one node (`v2ray-ctl compat on | off | status`)**: Router plugins and clients that bundle a V2Ray core older than v4.28 were refused for two reasons: V2Ray v5 rejects pre-AEAD VMess headers, and `ssl_reject_handshake` drops the TLS handshake because these clients send no SNI when the node address is an IP. Compat mode sets `V2RAY_VMESS_AEAD_FORCED=false` through a systemd drop-in and answers unmatched handshakes with the self-signed `localhost` certificate plus `return 444`. Node parameters stay the same, and the real domain is never exposed to a bare-IP scan. It is off by default. The installer asks once, unattended installs can set `V2RAY_LEGACY_CLIENT=1`, and reinstalls and self-healing keep the choice.
- **Direct-IP import link**: `v2ray-ctl info` prints a second `vmess://` link with the server IP as the address when the domain resolves straight to the server. It suits router plugins and does not depend on DNS.

### Fixed
- Installing on a server that ran another script no longer leaves V2Ray stopped with `open /var/log/v2ray/access.log: permission denied`. The log folder is handed to the service user on every render, so `v2ray-ctl fix` repairs it too.
- The camouflage site is now picked from the ones this server can actually open. Before, a random pick could return `502` in regions that cannot reach it, and `v2ray-ctl fix` skipped the rotation when another check failed at the same time.
- **Self-healing timer that silently stopped**: after a reinstall the 15-minute timer could stay in the `elapsed` state and never fire again while `v2ray-ctl doctor` still reported it as active. The timer now runs on the wall clock (`OnCalendar=*:0/15`), and the health check fails unless a next run is really scheduled.
- **Reinstalls no longer use up the Let's Encrypt quota**: every reinstall requested a new certificate, so the sixth one in a week was refused and the install stopped. A certificate that is still valid for the same domain is now reused, and a failed request falls back to the one already on disk.
- **Changing the domain**: the old domain's renewal wrote into the same files and could replace the new certificate weeks later. Its renewal entry is now removed, and the health check verifies that the certificate belongs to the current domain.
- Reinstalls keep a custom port instead of going back to 443. Ports are validated before anything is installed.
- `--uninstall` over a plain SSH command said "cancelled" and changed nothing, because `/dev/tty` exists even without a terminal. Uninstalling also stops V2Ray from starting at the next boot.
- The installer waits for the apt lock that a fresh VPS holds during its first automatic update, continues when an unrelated package source is broken, names the program that occupies port 80 or the node port, enables V2Ray at boot when the core was already installed, and works on servers without IPv6.

### Changed
- Node names in links and the Clash line are now the plain domain, without the `V2Ray-` prefix.
- Debian 11 left the supported list: it reached end of life and its security packages are disappearing from the official mirrors.

## [v1.4.0] · 2026-12-16

### Added
- **Official Cloudflare `cf` CLI Integration & One-Sentence AI Orchestration**:
  - Added zero-prompt non-interactive deployment (`V2RAY_DOMAIN=<fqdn> bash <(curl -fsSL https://raw.githubusercontent.com/dohwanyeo/V2Ray/main/install.sh)` and `install.sh --domain <fqdn>`) so desktop coding agents (`Claude Code`, `Cursor`, `Codex`, `Windsurf`) can provision DNS locally via `cf` CLI (`npm install -g cf && cf auth login`) with zero Cloudflare API tokens stored on the VPS.
  - Added native `cf` CLI detection in `scripts/domain_wizard.py` (`cf zones list`, `cf dns records list/create/edit/delete --force`) alongside existing `$1` NameSilo (`NSCHINA`), `$0` deSEC, and Cloudflare Token tracks.
  - Added `v2ray-ctl cf-cdn` (`--on`, `--off`, `--status`, `--print-cmd`, `--json`) to switch between grey-cloud direct BBR and Orange-Cloud CDN rescue while locking `ssl` to `strict` (`Full (Strict)`) and `websockets` to `on`.
- **Cloudflare Anycast-Aware DDNS & 11-Gate Doctor (`G03`)**:
  - Updated `v2ray-ctl doctor` Gate 03 (`dns_alignment`) and `domain_wizard.py sync-ip` to recognize Cloudflare IPv4 Anycast edge blocks and preserve active `proxied: true` settings during 15-minute `systemd` IP reconciliation cycles.

## [v1.3.0] · 2026-12-11

### Added
- **Official Production Hub & Ultra-Short Installer (`https://v2ray.now` & `https://raw.githubusercontent.com/dohwanyeo/V2Ray/main/install.sh`)**: Launched the flagship production portal featuring `bash <(curl -fsSL https://raw.githubusercontent.com/dohwanyeo/V2Ray/main/install.sh)` one-line bootstrap, custom-port command builder, 16 bilingual platform tutorials (`v2rayN`, `v2rayNG`, `iOS Shadowrocket & macOS`, `Linux & OpenWrt`, `config.json`, `$0/$1 Domain Onboarding`, `11-Gate Troubleshooting`), HTTP `Accept: text/markdown` content negotiation, and Agent Skills Discovery `v0.2.0` (`SHA-256` verified `SKILL.md`).
- **Differentiated Protocol & CLI Specification Portal (`https://dohwanyeo.github.io/V2Ray/`)**: Refactored the GitHub Pages companion site into a dedicated engineering specification and CLI reference portal covering the 4-layer Mode 4 isolation topology, `v2ray-ctl` POSIX exit codes and `doctor --json` telemetry schema, `Nginx ssl_reject_handshake` packet-level SNI defense analysis, and the ACME ECDSA P-256 + 15-minute dynamic IPv4 DDNS state machine, with canonical consolidation of end-user tutorial URLs to `v2ray.now`.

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
