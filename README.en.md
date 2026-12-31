<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/hero-en-light.svg">
  <img alt="V2Ray Server One-Click Install & Config Script (Mode 4 Website Camouflage & Self-Healing)" src=".github/assets/hero-en-light.svg" width="100%">
</picture>

<br>

[![Official Website](https://img.shields.io/badge/WEBSITE-V2RAY.NOW-111827?style=for-the-badge&logo=cloudflare&logoColor=white)](https://v2ray.now/en/)
[![Protocol Spec](https://img.shields.io/badge/CLI%20%26%20SPEC-GITHUB.IO-3546DF?style=for-the-badge&logo=readthedocs&logoColor=white)](https://dohwanyeo.github.io/V2Ray/en/)
[![Software DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25798444-0284C7?style=for-the-badge)](https://doi.org/10.5281/zenodo.25798444)
[![Release](https://img.shields.io/github/v/release/dohwanyeo/V2Ray?style=for-the-badge&label=RELEASE&color=1D4ED8&logo=github&logoColor=white)](https://github.com/dohwanyeo/V2Ray/releases/latest)
[![CI Gate](https://img.shields.io/github/actions/workflow/status/dohwanyeo/V2Ray/ci.yml?branch=main&style=for-the-badge&label=CI%20AUDIT&logo=githubactions&logoColor=white)](https://github.com/dohwanyeo/V2Ray/actions/workflows/ci.yml)
[![V2Ray v5 AEAD](https://img.shields.io/badge/V2RAY%20CORE-V5%20AEAD-0369A1?style=for-the-badge&logo=v2ray&logoColor=white)](#01-three-lane-traffic-isolation-architecture)
[![TLS 1.3 ECC](https://img.shields.io/badge/TLS%201.3-ECC%20P256-047857?style=for-the-badge&logo=letsencrypt&logoColor=white)](#02-dual-track-automated-domain--tls-onboarding)
[![11-Gate Doctor](https://img.shields.io/badge/AUTO%20HEAL-11%20GATES-0F172A?style=for-the-badge&logo=linux&logoColor=white)](#03-11-gate-self-healing--zero-retention-ai-doctor)
[![MIT License](https://img.shields.io/badge/LICENSE-MIT-334155?style=for-the-badge)](LICENSE)

<p>
  <a href="README.md"><strong>简体中文</strong></a> · <strong>English Documentation</strong> · <a href="https://v2ray.now/en/"><strong>🌐 Official Site & Client Guides (v2ray.now) ↗</strong></a> · <a href="https://dohwanyeo.github.io/V2Ray/en/"><strong>📐 CLI & Anti-Probe Protocol Spec ↗</strong></a>
</p>

<p>
  <a href="#clone--audit-from-github">⚡ Clone &amp; Install</a> ·
  <a href="#00-step-by-step-beginner-checklist-0-to-5">🧭 0-to-5 Checklist</a> ·
  <a href="#01-three-lane-traffic-isolation-architecture">🛡️ Anti-Probe Stack</a> ·
  <a href="#02-dual-track-automated-domain--tls-onboarding">🌐 Auto Domain & TLS</a> ·
  <a href="#03-11-gate-self-healing--zero-retention-ai-doctor">🩺 AI Self-Healing</a> ·
  <a href="#04-multi-platform-client-setup">📱 Client Matrix</a> ·
  <a href="#05-operations-reference--troubleshooting-faq">❓ FAQ</a>
</p>

</div>

---

# V2Ray Server One-Click Install & Config Script for Linux (VMess + WebSocket + TLS 1.3 Website Camouflage)

Why do so many self-hosted V2Ray servers get their VPS IP addresses blocked within days, while veteran deployments run untouched for years?

The root cause is almost always the same: beginners get stuck buying a domain and editing DNS records, so they fall back to bare-IP proxies, self-signed TLS certificates, or overcrowded shared SNI domains that active port scanners fingerprint in seconds.

This repository eliminates vulnerable bare-IP configurations and automates one production-grade architecture for **Ubuntu** and **Debian** Linux servers: **`V2Ray v5 (VMess AEAD) + WebSocket + Nginx TLS 1.2/1.3 + Bare-IP TLS Handshake Rejection + Live Public Academic Website Camouflage + TCP BBR + 11-Gate Automated Self-Healing`**.

---

> **Independent Community Project Notice**: `dohwanyeo/V2Ray` and its documentation portal (`v2ray.now`) are independent MIT open-source Linux configuration tools and are not affiliated with Project V / V2Fly (`v2fly.org`, `github.com/v2fly/v2ray-core`) or `2dust`.

---

## Clone & Audit from GitHub

Supported Linux distributions: **Ubuntu 20.04 / 22.04 / 24.04+** and **Debian 12 / 13+** (`x86_64` and `arm64`). Clone the auditable source repository on your VPS and run `install.sh`:

```bash
git clone https://github.com/dohwanyeo/V2Ray.git && cd V2Ray && sudo bash install.sh
```

GitHub Raw non-interactive command:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/dohwanyeo/V2Ray/main/install.sh)
```

> [!IMPORTANT]
> **Cloud Firewall Preflight**: On AWS Lightsail, Oracle Cloud, Google Cloud, or Alibaba Cloud International, open inbound **TCP `80`** and **TCP `443`** in your cloud provider's web Security Group panel before running the script.

---

## 00. Step-by-Step Beginner Checklist (0 to 5)

Zero manual DNS record editing or Nginx configuration is required. Follow these 5 steps from start to finish:

| Step | What You Do | What the Installer Automates Behind the Scenes |
| :---: | :--- | :--- |
| **Step 0** | Provision an Ubuntu or Debian VPS and open inbound TCP `80` and `443` in your cloud panel | Detects CPU architecture (`x86_64` / `arm64`), OS release, and primary public IPv4 |
| **Step 1** | Pick **[Track A (\$1 Independent Domain)](#track-a-1-independent-domain-via-namesilo-recommended-for-multi-year-stability)** or **Track B (\$0 Email-Activated Free Domain)** | Prevents bare-IP exposure so raw IP scans never discover a proxy fingerprint |
| **Step 2** | SSH into your VPS as `root` and paste the one-click install command | Synchronizes UTC system clock (preventing AEAD 60s drift drops) and enables kernel TCP BBR |
| **Step 3** | Paste your domain API key (or enter your email once and click the confirmation link) | Purges default registrar parking IPs, binds your VPS IPv4, and issues an ECC P-256 TLS cert |
| **Step 4** | Watch the terminal execute **11 live audit gates** until `11/11 [PASS]` prints in green | Configures `ssl_reject_handshake`, live open-access academic site proxy, and loopback WS |
| **Step 5** | Scan the terminal QR code (or copy the `vmess://` URI) in your mobile or desktop client | Arms a 15-minute `systemd` timer that auto-renews certs and syncs dynamic VPS IP changes |

---

## 01. Three-Lane Traffic Isolation Architecture

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/arch-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/arch-en-light.svg">
  <img alt="V2Ray Mode 4 Three-Lane Traffic Isolation Blueprint" src=".github/assets/arch-en-light.svg" width="100%">
</picture>
</div>

<br>

Every public IPv4 address is probed hundreds of times a day by automated TLS scanners. When an automated scanner hits your raw VPS IP on port `443`, does your server hand over your domain certificate and reveal itself?

Our Nginx front-gate splits incoming connections into three isolated lanes:

| Security Layer | Typical Vulnerable Self-Hosted Setup | Mode 4 Anti-Probe Camouflage Stack |
| :--- | :--- | :--- |
| **Direct Bare-IP:443 Scan** | Leaks your domain TLS certificate or proxy handshake on raw IP probes | Enforces `ssl_reject_handshake on` for raw IP requests with **zero certificate exposure** |
| **Browser or Censor Visit** | Blank page, default Nginx welcome stub, or fingerprinted static HTML template | Reverse-proxies a live public open-access academic archive (`HTTP 200`) |
| **Active Probe on WS Path** | Leaks V2Ray error headers when hit by plain HTTP GET requests | Non-WebSocket requests receive a standard Nginx `404`; V2Ray listens only on `127.0.0.1` |
| **Domain & ACME Provisioning** | Manual DNS edits, leftover registrar parking A records, port conflicts | Automated NameSilo, deSEC, and Cloudflare API wizard clears parking IPs and signs ECC certs |
| **Day-2 Maintenance** | Broken connections when certs expire or dynamic VPS IPv4 changes | 15-minute `systemd` self-healing timer (dynamic DNS sync) + zero-retention uncensored AI doctor |

---

## 02. Dual-Track Automated Domain & TLS Onboarding

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/tracks-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/tracks-en-light.svg">
  <img alt="Dual-Track Automated Domain and TLS Comparison" src=".github/assets/tracks-en-light.svg" width="100%">
</picture>
</div>

<br>

Choose either automated domain track inside the terminal installer:

### Track A: \$1 Independent Domain via NameSilo (Recommended for Multi-Year Stability)

Owning an independent domain gives your server isolated reputation with zero neighbor abuse. You can register a clean domain for **\$1.00** first year (includes free lifetime WHOIS privacy; supports Alipay, PayPal, and cards):

1. Open NameSilo: **[https://www.namesilo.com/?rid=041c026wk](https://www.namesilo.com/?rid=041c026wk)**
2. Add an affordable extension such as `.top` or `.sbs` (around \$1.88/year) to your cart.
3. Apply the promo code below at checkout for **\$1.00 off** (\$1.00 minimum checkout):

```text
NSCHINA
```

4. Open **[NameSilo API Manager](https://www.namesilo.com/account_api.php)** to generate an API key.
5. Select option `1` in the installer and paste the API key. The script automatically lists your domains, deletes NameSilo's default parking A records, binds your VPS IPv4, and issues a Let's Encrypt ECC-256 certificate.

> [!TIP]
> **Why Manual NameSilo Setups Fail ACME Validation**: Fresh NameSilo domains ship with multiple default parking A records. Beginners often add their VPS IP without deleting the default parking records, causing round-robin DNS failures during certificate issuance. Our API wizard wipes every stale parking record automatically. Existing **Cloudflare** domains can use **Track C (Official Cloudflare `cf` CLI One-Sentence AI Onboarding)** below with zero API token copying, or option `3` inside the terminal wizard.

### Track C: Official Cloudflare `cf` CLI One-Sentence AI Deploy & Blocked-IP Rescue

If your domain is already on Cloudflare, you never need to hunt for Zone IDs or mint manual API tokens in the web dashboard. Install Cloudflare's official **`cf` CLI** (`https://developers.cloudflare.com/cf/`) once on your laptop and sign in via browser:

```bash
npm install -g cf && cf auth login
```

Then send **one plain sentence** to your desktop coding agent (Claude Code, Cursor, Codex, or Windsurf) with zero Cloudflare credentials ever stored on the VPS:

```text
Deploy dohwanyeo/V2Ray on my VPS 203.0.113.88: use my local cf CLI on zone example.com to create a grey-cloud A record docs.example.com pointing to 203.0.113.88 (delete any conflicting A/AAAA/CNAME first), then SSH in to clone https://github.com/dohwanyeo/V2Ray.git, run V2RAY_DOMAIN=docs.example.com bash install.sh, and verify 11/11 doctor checks pass.
```

**10-Second Blocked-IP Rescue (Even When SSH Is Unreachable)**: If your VPS direct IPv4 ever gets blocked so you cannot even SSH into the server, tell your local desktop AI one sentence:

```text
My V2Ray node docs.example.com is blocked on direct IP. Use my local cf CLI on zone example.com to set docs.example.com proxied=true, lock zone ssl to strict, and turn websockets on.
```

Your agent runs four official `cf` CLI commands locally (also available on the VPS via `v2ray-ctl cf-cdn --on` or `--print-cmd`), reviving every mobile and desktop client immediately without changing client `vmess://` links while the 15-minute `systemd` timer automatically preserves Orange Cloud mode:

```bash
REC_ID=$(cf dns records list --zone example.com --name docs.example.com --type A | jq -r '.[0].id')
cf dns records edit "$REC_ID" --zone example.com --body '{"proxied":true}'
cf zones settings edit ssl --zone example.com --body '{"value":"strict"}'
cf zones settings edit websockets --zone example.com --body '{"value":"on"}'
```

### Track B: \$0 Instant Free Domain via deSEC.io (German Security Foundation)

Want to test the entire camouflage stack for \$0 in 60 seconds with no credit card? The installer integrates directly with **deSEC (`*.dedyn.io`)**, operated by a German non-profit cybersecurity foundation and listed on the Mozilla Public Suffix List (50 Let's Encrypt certs/week per subdomain + full DNSSEC):

1. Run the one-click installer and select option `2`.
2. Enter your email address once in the terminal. The wizard pre-registers a clean academic subdomain (`*.dedyn.io`) and dispatches an activation email.
3. Click the activation link in your inbox; the terminal detects activation within 5 seconds, mints a permanent renewal token, writes your VPS IPv4, and issues your TLS 1.3 certificate over **DNS-01** (succeeds even if your host blocks inbound port 80).

---

## 03. 11-Gate Self-Healing & Zero-Retention AI Doctor

<div align="center">
<img alt="v2ray-ctl doctor 11 deterministic gates and zero-retention AI repair console" src=".github/assets/doctor-en.svg" width="100%">
</div>

<br>

Every installation installs `v2ray-ctl` alongside a 15-minute `systemd` auto-healing timer:

```bash
v2ray-ctl doctor    # Run 11 deterministic gates (UTC clock, BBR, DNS match, ECC cert, SNI guard, WS 101)
v2ray-ctl fix       # Idempotent auto-repair (syncs clock, re-applies BBR, updates dynamic IP in DNS, renews cert)
v2ray-ctl chat      # Launch US AWS zero-retention uncensored AI troubleshooting engineer
v2ray-ctl info      # Print vmess:// URI, Clash Meta YAML line, client JSON, and terminal QR code
```

### Why Built-In AI Repair Uses US Zero-Retention Uncensored Inference

Routing proxy diagnostics through domestic LLM APIs requires phone real-name KYC and frequently triggers censorship refusals whenever logs mention `V2Ray`, `VMess`, or firewall blocks.

`v2ray-ctl chat` connects directly to **Morse** running on **US AWS zero-log, zero-retention infrastructure**:

1. Create an account and claim free signup credits: **[https://trymorse.ai/r/7umqje95](https://trymorse.ai/r/7umqje95)**
2. Generate an `sk_morse_` API key in `https://console.trymorse.ai` (no phone KYC required) and paste it into `v2ray-ctl chat` (saved locally with strict `0600` permissions).
3. Three local code guardrails protect your server during every AI session:
   - **Guardrail 1 (Mandatory Local Secret Redaction)**: UUIDs, API tokens, and credentials are stripped locally before any diagnostic text leaves your VPS;
   - **Guardrail 2 (Strict Read-Only + Fix Allowlist)**: The assistant can only inspect deterministic diagnostics and invoke idempotent `v2ray-ctl fix`;
   - **Guardrail 3 (Post-Fix 11/11 Re-Verification)**: Every repair action triggers a mandatory re-run of all 11 checks before reporting resolution.

---

## 04. Multi-Platform Client Setup

All deployments use modern **VMess AEAD (`alterId: 0`) + WebSocket + TLS 1.3**, compatible out of the box with mainstream clients:

| Platform | Recommended Clients | Quick Configuration Tips |
| :--- | :--- | :--- |
| **Android** | **v2rayNG** / **FlClash** / **Karing** | Install the `arm64-v8a` package, tap `+` to scan the terminal QR code, and enable bypass for LAN and domestic addresses. |
| **Windows** | **v2rayN** / **Clash Verge Rev** / **FlClash** | Copy the `vmess://` URI and press `Ctrl+V` inside v2rayN; test connectivity using Real Delay (`Ctrl+R`). |
| **iOS / iPadOS** | **Shadowrocket** / **Karing** | Scan the terminal QR code directly and keep Global Routing set to `Config`. |
| **macOS / Linux** | **Clash Verge Rev** / **FlClash** / **v2rayN** | Import the `vmess://` URI or paste the single-line Mihomo YAML snippet from `v2ray-ctl info`. |
| **Router plugins** | Asuswrt-Merlin / OpenWrt proxy plugins | Paste the `vmess://` URI where links are accepted. A box labelled "use JSON config" takes JSON only: copy the whole JSON line printed by `v2ray-ctl info`. |

### In-Depth Platform & Server Configuration Guides (`v2ray.now/en`)

- **[v2rayN for Windows 10/11 Download, VMess Setup & Split-Routing Guide](https://v2ray.now/en/v2rayn-windows/)**
- **[v2rayNG for Android APK Architecture Selection & QR Code Setup Guide](https://v2ray.now/en/v2rayng-android/)**
- **[V2Ray on iOS (Shadowrocket / Karing) & macOS Client Setup Guide](https://v2ray.now/en/v2ray-ios-mac/)**
- **[V2Ray Client on Linux Desktop & OpenWrt Routers (PassWall / luci-app-v2ray)](https://v2ray.now/en/v2ray-linux-openwrt/)**
- **[V2Ray Server config.json & Nginx WebSocket TLS 1.3 Camouflage Templates](https://v2ray.now/en/v2ray-config/)**
- **[How to Build a Free Private V2Ray Server ($0 deSEC Domain or $1 Independent TLD)](https://v2ray.now/en/free-v2ray-server/)**
- **[V2Ray Troubleshooting Manual: Fix Timeouts, 60s Clock Skew & Dynamic IP Sync](https://v2ray.now/en/v2ray-troubleshooting/)**

### Open-Source Protocol & CLI Engineering Specifications (`dohwanyeo.github.io/V2Ray/en`)

- **[V2Ray Mode 4 Anti-Probe Topology & 11 Deterministic Invariants Whitepaper](https://dohwanyeo.github.io/V2Ray/en/)**
- **[v2ray-ctl CLI Command Reference, POSIX Exit Codes & 11-Gate JSON Schema](https://dohwanyeo.github.io/V2Ray/en/cli-reference/)**
- **[Nginx ssl_reject_handshake Active Probing & TLS SNI Leak Analysis](https://dohwanyeo.github.io/V2Ray/en/sni-probe-defense/)**
- **[Automated ACME ECDSA P-256 Provisioning & 15-Minute Dynamic IPv4 DDNS Spec](https://dohwanyeo.github.io/V2Ray/en/acme-dns01-spec/)**
- **[Zenodo Permanent Software Archive (`v1.5.1` DOI: `10.5281/zenodo.25798444`)](https://doi.org/10.5281/zenodo.25798444)**
- **[Public Read-Only Streamable HTTP MCP Server (`v2ray.now/mcp`)](https://v2ray.now/.well-known/mcp/server-card.json)**: Exposes `v2ray_mode4_search_guides`, `v2ray_mode4_client_matrix`, and `v2ray_mode4_doctor_gates` for AI coding agents.

> [!WARNING]
> **60-Second Clock Sync Requirement**: VMess AEAD requires your phone or PC clock to match UTC within **60 seconds**. If `v2ray-ctl doctor` passes all 11 checks on the server while your client times out, toggle automatic network time sync off and back on in your device settings.

### Desktop SSH & `cf` CLI AI Assistant Prompt (Claude Code / Cursor / Codex / Windsurf)

If you manage servers and Cloudflare from a desktop AI coding assistant, paste this instruction directly:

```text
Audit or rescue my authorized Linux V2Ray Mode 4 server safely:
1. Over SSH, execute `v2ray-ctl doctor --json` first to inspect all 11 deterministic health checks (UTC clock drift, BBR, DNS or Cloudflare Anycast alignment, ECC TLS validity, V2Ray loopback listener, Nginx syntax, bare-IP TLS handshake rejection, academic camouflage HTTP 200, non-WebSocket 404 probe guard, WebSocket 101 upgrade, and autoheal systemd timer).
2. Never print or expose raw UUIDs, TLS private keys, or API tokens from `/etc/v2ray-mode4/` in chat output.
3. If any server check fails, run `v2ray-ctl fix` and re-run `v2ray-ctl doctor --json` to confirm 11/11 checks pass.
4. If all 11 server checks pass (or SSH itself times out because direct VPS IPv4 is blocked) and the domain is on Cloudflare, use my local `cf` CLI to enable Orange Cloud CDN rescue: look up the A record via `cf dns records list --zone <zone> --name <fqdn> --type A`, set `{"proxied":true}` via `cf dns records edit`, and enforce `cf zones settings edit ssl --zone <zone> --body '{"value":"strict"}'` plus `cf zones settings edit websockets --zone <zone> --body '{"value":"on"}'`.
```

---

## 05. Operations Reference & Troubleshooting FAQ

### Command Reference

| Command | Description |
| :--- | :--- |
| `v2ray-ctl info` | Reprint connection parameters, `vmess://` URIs (domain and direct-IP), Clash Meta YAML line, client JSON (one layout for older cores, one for new Xray), and QR code |
| `v2ray-ctl doctor` | Run all 11 deterministic health and anti-probe checks (`--json` for structured output) |
| `v2ray-ctl fix` | Run idempotent repair (syncs new dynamic VPS IPv4 to DNS while preserving Orange Cloud state) |
| `v2ray-ctl compat on` | Accept old router plugins and outdated clients alongside new ones (`off` restores the default, `status` shows the current mode) |
| `v2ray-ctl cf-cdn --on` | Enable Cloudflare Orange Cloud CDN + `Full (Strict)` + WebSockets via `cf` CLI or saved token (`--off` for direct BBR, `--print-cmd` for local commands) |
| `v2ray-ctl chat` | Start US zero-retention uncensored AI troubleshooting (includes offline fallback KB) |
| `v2ray-ctl set-morse-key` | Configure or rotate your local Morse `sk_morse_` API key |
| `bash install.sh --uninstall` | Cleanly remove Mode 4 configs, Nginx vhost, and `systemd` timer |

### Frequently Asked Questions (Click to Expand)

<details>
<summary><strong>1. Why do clients fail to connect even when v2ray-ctl doctor reports 11/11 [PASS]?</strong></summary>
<br>

A `11/11 [PASS]` score proves DNS, TLS 1.3 ECC certificates, bare-IP SNI rejection, academic camouflage, and the local WebSocket tunnel are working properly on the VPS. External connection failures come down to two checks:
1. **Cloud Provider Security Group**: Open your cloud console (AWS, Oracle, GCP, Alibaba Cloud) and allow inbound `TCP 80` and `TCP 443`.
2. **Client Clock Skew > 60 Seconds**: Re-sync automatic network time on your phone or computer.

</details>

<details>
<summary><strong>2. Do I need to reinstall if my VPS public IPv4 changes?</strong></summary>
<br>

No. Deployments configured with Track A (NameSilo / Cloudflare API) or Track B (deSEC) automatically detect public IPv4 changes every 15 minutes and update your domain's DNS A record. You can also run `v2ray-ctl fix` right after an IP change for instant DNS synchronization without editing client configs.

</details>

<details>
<summary><strong>3. Can I rescue a blocked IP or bypass peak congestion with the Cloudflare `cf` CLI?</strong></summary>
<br>

Yes. Mode 4 runs standard `VMess + WebSocket + TLS 1.3` on port `443`. Keep the record grey-cloud (DNS-only) for maximum direct BBR throughput; whenever direct routing experiences loss or an IP block, let your desktop AI run `cf dns records edit` (`{"proxied":true}`), `cf zones settings edit ssl` (`{"value":"strict"}`), and `cf zones settings edit websockets` (`{"value":"on"}`) locally (or run `v2ray-ctl cf-cdn --on` on the server) to restore full connectivity in 10 seconds without touching client configs.

</details>

<details>
<summary><strong>4. An old router plugin cannot connect while my phone and PC work. What should I do?</strong></summary>
<br>

Plugins that bundle a V2Ray core older than v4.28 send the legacy VMess header, and they send no domain name when the node address is an IP. Both are refused by default. Run one command on the server and old and new clients work side by side, with the same node parameters and no re-import:

```bash
v2ray-ctl compat on
```

The installer also asks once (answer `y`), and unattended installs can set `V2RAY_LEGACY_CLIENT=1`. The trade-off: a scan of the bare server IP then sees a self-signed `localhost` certificate (never your domain) instead of a refused handshake, so leave it off if all your clients are current.

</details>

<details>
<summary><strong>5. Will uninstalling affect other Nginx websites or Docker containers on my server?</strong></summary>
<br>

No. Running `bash install.sh --uninstall` removes only `/etc/v2ray-mode4/`, `/etc/nginx/conf.d/v2ray-mode4.conf`, `v2ray-autoheal.timer`, and `/usr/local/bin/v2ray-ctl`, leaving existing server workloads untouched.

</details>

---

## Privacy & Zero Default Telemetry

Zero background telemetry by default. An opt-in 8-field sanitized error-code prompt is offered only when an interactive TTY session encounters a failure (default `N`, permanently disabled via `--no-report` or `V2RAY_NO_REPORT=1`). See [docs/PRIVACY.md](docs/PRIVACY.md).

---

Need troubleshooting help? Submit sanitized `v2ray-ctl doctor` output via the [Structured Diagnostic Issue Form](https://github.com/dohwanyeo/V2Ray/issues/new/choose).

---

## License

Released under the [MIT License](LICENSE). All deployment scripts, DNS automation wizards, and 11-gate diagnostic controllers are open-source and auditable.
