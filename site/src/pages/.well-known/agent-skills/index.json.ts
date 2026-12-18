import type { APIRoute } from "astro";
import { createHash } from "node:crypto";
import { BASE_PATH, MAIN_SITE_ORIGIN, SPEC_ORIGIN } from "../../../data/specContent";

export const SPEC_SKILL_MD = `---
name: v2ray-ctl-protocol-spec
description: Protocol and CLI engineering specification for v2ray-ctl 11-gate JSON diagnostics, Cloudflare cf CLI zero-token provisioning and Full (Strict) CDN rescue, Nginx ssl_reject_handshake SNI defense, and ACME ECDSA P-256 DDNS automation.
---

# V2Ray Mode 4 & v2ray-ctl Protocol Specification Skill

## Overview

Reference specification for non-interactive \`V2RAY_DOMAIN\` deployment, official Cloudflare \`cf\` CLI DNS/SSL orchestration, parsing \`v2ray-ctl doctor --json\` output, exit codes, and Nginx TLS 1.3 \`ssl_reject_handshake\` anti-probing state machines.

## Official Cloudflare \`cf\` CLI Agent Workflow

1. **Zero-Token Provisioning (Grey-Cloud Direct BBR)**:
   \`\`\`bash
   cf dns records create --zone <zone> --body '{"type":"A","name":"<fqdn>","content":"<vps_ipv4>","ttl":1,"proxied":false}'
   ssh root@<vps_ipv4> "git clone https://github.com/dohwanyeo/V2Ray.git /tmp/v2ray-mode4 && V2RAY_DOMAIN=<fqdn> bash /tmp/v2ray-mode4/install.sh"
   \`\`\`
2. **10-Second Blocked-IP CDN Rescue (No SSH Needed)**:
   \`\`\`bash
   REC_ID=$(cf dns records list --zone <zone> --name <fqdn> --type A | jq -r '.[0].id')
   cf dns records edit "$REC_ID" --zone <zone> --body '{"proxied":true}'
   cf zones settings edit ssl --zone <zone> --body '{"value":"strict"}'
   cf zones settings edit websockets --zone <zone> --body '{"value":"on"}'
   \`\`\`

## Key Specification Endpoints

- CLI Reference & JSON Schema: \`${SPEC_ORIGIN}${BASE_PATH}/en/cli-reference/index.md\`
- Active Probing & SNI Leak Analysis: \`${SPEC_ORIGIN}${BASE_PATH}/en/sni-probe-defense/index.md\`
- ACME ECC P-256 & Dynamic IPv4 DDNS: \`${SPEC_ORIGIN}${BASE_PATH}/en/acme-dns01-spec/index.md\`
- Production Installer & End-User Guides: \`${MAIN_SITE_ORIGIN}/llms.txt\`
`;

export const GET: APIRoute = () => {
  const digest = "sha256:" + createHash("sha256").update(Buffer.from(SPEC_SKILL_MD, "utf-8")).digest("hex");
  const doc = {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [
      {
        name: "v2ray-ctl-protocol-spec",
        type: "skill-md",
        description:
          "Protocol and CLI engineering specification for v2ray-ctl 11-gate JSON diagnostics, Nginx ssl_reject_handshake SNI defense, and ACME ECDSA P-256 DDNS automation.",
        url: `${SPEC_ORIGIN}${BASE_PATH}/.well-known/agent-skills/v2ray-ctl-spec/SKILL.md`,
        digest,
      },
    ],
  };
  return new Response(JSON.stringify(doc, null, 2) + "\n", {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
