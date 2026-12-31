import type { APIRoute } from "astro";
import { createHash } from "node:crypto";
import { SITE_ORIGIN } from "../../../data/siteContent";

export const SKILL_MARKDOWN = `---
name: v2ray-mode4-diagnostics
description: Deterministic 11-gate diagnostic, self-healing, and official Cloudflare cf CLI zero-token provisioning & Full (Strict) blocked-IP rescue workflow for Linux V2Ray Mode 4 servers.
---

# V2Ray Mode 4 Linux Diagnostic, Self-Healing & Cloudflare \`cf\` CLI Skill

## Purpose

Provide structured operational commands for provisioning, auditing, and rescuing V2Ray Mode 4 servers (VMess AEAD + WebSocket + Nginx TLS 1.3 + \`ssl_reject_handshake\` + TCP BBR) on Ubuntu 20.04+ and Debian 12+.

## Official Cloudflare \`cf\` CLI Agent Workflows (Zero Token Stored on VPS)

Prerequisite on operator workstation: \`npm install -g cf && cf auth login\` (\`https://developers.cloudflare.com/cf/\`).

### 1. Zero-Token DNS Provisioning + Non-Interactive SSH Install

\`\`\`bash
# Delete stale conflicting A/AAAA/CNAME records if present (--force for non-interactive agents)
cf dns records list --zone <zone> --name <fqdn>
# Create grey-cloud direct A record so ACME HTTP-01 ECC P-256 issues cleanly and BBR runs direct
cf dns records create --zone <zone> --body '{"type":"A","name":"<fqdn>","content":"<vps_ipv4>","ttl":1,"proxied":false}'
# Clone & inspect open-source installer directly from GitHub over SSH
ssh root@<vps_ipv4> "git clone https://github.com/dohwanyeo/V2Ray.git /tmp/v2ray-mode4 && V2RAY_DOMAIN=<fqdn> bash /tmp/v2ray-mode4/install.sh"
\`\`\`

### 2. 10-Second Blocked-IP CDN Rescue (Works Even When SSH Port 22 Is Blocked)

\`\`\`bash
REC_ID=$(cf dns records list --zone <zone> --name <fqdn> --type A | jq -r '.[0].id')
cf dns records edit "$REC_ID" --zone <zone> --body '{"proxied":true}'
cf zones settings edit ssl --zone <zone> --body '{"value":"strict"}'
cf zones settings edit websockets --zone <zone> --body '{"value":"on"}'
\`\`\`

## Read-Only Diagnostic Telemetry

On an authorized Linux VPS configured from \`https://github.com/dohwanyeo/V2Ray\`, the local CLI exposes deterministic 11-gate JSON health telemetry with secrets redacted:

\`\`\`bash
v2ray-ctl doctor --json
\`\`\`

The 11 verification gates cover:

1. \`utc_clock_sync\`: Server UTC clock drift within 60 seconds for VMess AEAD validation.
2. \`tcp_bbr_congestion\`: Linux kernel TCP BBR and \`fq\` qdisc active.
3. \`dns_ipv4_alignment\`: Public DNS A record matches current VPS egress IPv4 or Cloudflare Anycast edge CIDR.
4. \`tls_ecc_certificate\`: Valid Let's Encrypt ECC P-256 certificate with renewal margin.
5. \`v2ray_loopback_proc\`: V2Ray daemon bound strictly to \`127.0.0.1\` high loopback port.
6. \`nginx_config_syntax\`: Nginx configuration syntax valid and listening on TCP 80/443.
7. \`bare_ip_sni_reject\`: Direct TLS handshake to bare IPv4:443 rejected via \`ssl_reject_handshake\`.
8. \`reverse_proxy_frontgate\`: HTTPS root path serves standard reverse-proxied open-access HTML (\`200 OK\`).
9. \`ws_path_probe_guard\`: Unauthenticated HTTP GET to the WebSocket path returns \`404\`.
10. \`websocket_upgrade\`: Authenticated WebSocket Upgrade handshake returns \`101\`.
11. \`systemd_autoheal\`: 15-minute systemd timer active for certificate renewal and Anycast-preserving DDNS sync.

## Idempotent Self-Healing & CDN Toggle Commands

\`\`\`bash
v2ray-ctl fix
v2ray-ctl cf-cdn --on
v2ray-ctl cf-cdn --off
\`\`\`

## Reference Endpoints

- Main installer and user guides: \`${SITE_ORIGIN}/llms.txt\`
- Full bilingual Markdown corpus: \`${SITE_ORIGIN}/llms-full.txt\`
- Troubleshooting Markdown guide: \`${SITE_ORIGIN}/en/v2ray-troubleshooting/index.md\`
- Technical CLI and protocol specification: \`https://dohwanyeo.github.io/V2Ray/en/cli-reference/\`
`;

export const GET: APIRoute = () => {
  const bytes = Buffer.from(SKILL_MARKDOWN, "utf-8");
  const digest = "sha256:" + createHash("sha256").update(bytes).digest("hex");
  const doc = {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [
      {
        name: "v2ray-mode4-diagnostics",
        type: "skill-md",
        description:
          "Deterministic 11-gate diagnostic, self-healing, and official Cloudflare cf CLI zero-token provisioning & Full (Strict) blocked-IP rescue workflow for Linux V2Ray Mode 4 servers.",
        url: `${SITE_ORIGIN}/.well-known/agent-skills/v2ray-mode4-diagnostics/SKILL.md`,
        digest,
      },
    ],
  };
  return new Response(JSON.stringify(doc, null, 2) + "\n", {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
