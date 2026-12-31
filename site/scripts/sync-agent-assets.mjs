import fs from "node:fs";
import path from "node:path";
import { MCP_TOOLS, RELEASE_TAG, SITE_ORIGIN, ZENODO_DOI } from "../src/lib/agent-catalog.js";

const siteDir = process.cwd();
const pubDir = path.join(siteDir, "public");
const today = "2026-12-31";
const verClean = RELEASE_TAG.replace(/^v/, "");

function writeLf(relPath, content) {
  const full = path.join(pubDir, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.replace(/\r\n/g, "\n"), "utf-8");
}

// 1. SEP-2127 & MCP Server Card (/.well-known/mcp/server-card.json)
const serverCard = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: "now.v2ray/mode4-docs",
  version: verClean,
  protocolVersion: "2025-06-18",
  description: "Read-only MCP lookup for V2Ray Mode 4 Linux TLS 1.3 guides, client configs, and 11 doctor gates.",
  documentationUrl: `${SITE_ORIGIN}/llms.txt`,
  remotes: [
    {
      type: "streamable-http",
      url: `${SITE_ORIGIN}/mcp`,
    },
  ],
  serverInfo: {
    name: "v2ray-mode4-lookup",
    version: verClean,
    title: "V2Ray Mode 4 Docs & 11-Gate Diagnostic Lookup",
  },
  transport: {
    type: "streamable-http",
    endpoint: `${SITE_ORIGIN}/mcp`,
  },
  capabilities: {
    tools: {
      listChanged: false,
    },
  },
  tools: MCP_TOOLS,
};
writeLf(".well-known/mcp/server-card.json", JSON.stringify(serverCard, null, 2) + "\n");

// 2. RFC 9727 API Catalog (/.well-known/api-catalog)
writeLf(
  ".well-known/api-catalog",
  JSON.stringify(
    {
      linkset: [
        {
          anchor: `${SITE_ORIGIN}/api/`,
          "service-desc": [
            {
              href: `${SITE_ORIGIN}/openapi.json`,
              type: "application/json",
            },
          ],
          "service-doc": [
            {
              href: `${SITE_ORIGIN}/llms.txt`,
              type: "text/plain",
            },
          ],
          status: [
            {
              href: `${SITE_ORIGIN}/api/health`,
              type: "application/json",
            },
          ],
        },
      ],
    },
    null,
    2,
  ) + "\n",
);

// 3. OpenAPI 3.1 Specification (/openapi.json)
writeLf(
  "openapi.json",
  JSON.stringify(
    {
      openapi: "3.1.0",
      info: {
        title: "V2Ray Mode 4 Docs Public Read-Only Lookup API",
        version: verClean,
        description:
          "Public, unauthenticated read-only lookup endpoints for V2Ray Mode 4 Ubuntu/Debian Nginx TLS 1.3 deployment guides, multi-platform client setup matrices, and the 11 deterministic v2ray-ctl doctor checks.",
        license: {
          name: "MIT",
          url: "https://opensource.org/licenses/MIT",
        },
      },
      servers: [{ url: SITE_ORIGIN }],
      paths: {
        "/api/health": {
          get: {
            operationId: "getHealth",
            summary: "Check read-only documentation lookup service health and catalog counts",
            responses: {
              "200": {
                description: "Operational service status and catalog counts",
                content: { "application/json": { schema: { type: "object" } } },
              },
            },
          },
        },
        "/api/agent/guides": {
          get: {
            operationId: "searchGuides",
            summary: "Search bilingual V2Ray Mode 4 server, client, and troubleshooting guides",
            parameters: [
              {
                name: "q",
                in: "query",
                required: true,
                description: "Search keyword (e.g. v2rayN, v2rayNG, Shadowrocket, OpenWrt, 502, clock)",
                schema: { type: "string", minLength: 1, maxLength: 120 },
              },
              {
                name: "lang",
                in: "query",
                required: false,
                description: "Optional language filter: zh, en, or all",
                schema: { type: "string" },
              },
            ],
            responses: {
              "200": {
                description: "Matched guides and diagnostic gates with canonical and Markdown URLs",
                content: { "application/json": { schema: { type: "object" } } },
              },
              "400": {
                description: "Missing query parameter q",
                content: { "application/json": { schema: { type: "object" } } },
              },
            },
          },
        },
        "/api/agent/clients": {
          get: {
            operationId: "getClientMatrix",
            summary: "Retrieve verified V2Ray / Clash / OpenWrt client setup profiles by OS platform",
            parameters: [
              {
                name: "platform",
                in: "query",
                required: false,
                description: "Optional platform id (windows, android, ios, macos, linux, openwrt)",
                schema: { type: "string" },
              },
            ],
            responses: {
              "200": {
                description: "Client matrix entry or full multi-platform matrix",
                content: { "application/json": { schema: { type: "object" } } },
              },
              "404": {
                description: "Unknown platform identifier",
                content: { "application/json": { schema: { type: "object" } } },
              },
            },
          },
        },
        "/api/agent/gates": {
          get: {
            operationId: "getDoctorGates",
            summary: "Retrieve 11 deterministic v2ray-ctl doctor gate invariants and repair commands",
            parameters: [
              {
                name: "q",
                in: "query",
                required: false,
                description: "Optional gate id (01-11) or keyword (e.g. clock, bbr, sni, systemd)",
                schema: { type: "string" },
              },
            ],
            responses: {
              "200": {
                description: "Matching v2ray-ctl doctor gates",
                content: { "application/json": { schema: { type: "object" } } },
              },
            },
          },
        },
      },
    },
    null,
    2,
  ) + "\n",
);

// 4. ARD Capability Manifest (/.well-known/ai-catalog.json)
writeLf(
  ".well-known/ai-catalog.json",
  JSON.stringify(
    {
      specVersion: "1.0",
      host: {
        displayName: "V2Ray Mode 4 Docs",
        identifier: "did:web:v2ray.now",
        documentationUrl: `${SITE_ORIGIN}/llms.txt`,
      },
      entries: [
        {
          identifier: "urn:air:v2ray.now:mcp:mode4-lookup",
          displayName: "V2Ray Mode 4 Guides & 11-Gate Diagnostic MCP Server",
          type: "application/mcp-server-card+json",
          url: `${SITE_ORIGIN}/.well-known/mcp/server-card.json`,
          description:
            "Read-only Streamable HTTP MCP server for searching V2Ray Mode 4 Ubuntu/Debian Nginx TLS 1.3 guides, client setup profiles, and 11 deterministic doctor checks.",
          representativeQueries: [
            "How do I configure v2rayN on Windows 11 or v2rayNG on Android for VMess WebSocket TLS 1.3?",
            "What are the 11 deterministic v2ray-ctl doctor gates and how do I fix 60s UTC clock skew?",
            "How do I import V2Ray Mode 4 JSON outbound config into OpenWrt PassWall or router plugins?",
          ],
        },
        {
          identifier: "urn:air:v2ray.now:skill:v2ray-mode4-diagnostics",
          displayName: "V2Ray Mode 4 Diagnostic & Cloudflare cf CLI Rescue Skill",
          type: "text/markdown",
          url: `${SITE_ORIGIN}/.well-known/agent-skills/v2ray-mode4-diagnostics/SKILL.md`,
          description:
            "Zero-token Cloudflare cf CLI DNS provisioning, 10-second Orange Cloud blocked-IP rescue, and 11-gate v2ray-ctl diagnostic workflow.",
          representativeQueries: [
            "Audit my Linux V2Ray Mode 4 server with v2ray-ctl doctor --json without exposing secrets",
            "Rescue a blocked VPS IPv4 using local Cloudflare cf CLI Full Strict and WebSockets",
          ],
        },
        {
          identifier: "urn:air:v2ray.now:api:public-lookup",
          displayName: "V2Ray Mode 4 OpenAPI 3.1 Documentation Lookup API",
          type: "application/json",
          url: `${SITE_ORIGIN}/openapi.json`,
          description:
            "OpenAPI 3.1 specification for unauthenticated guide search, client matrix, and 11-gate diagnostic schema endpoints.",
          representativeQueries: [
            "Query V2Ray Mode 4 client setup matrix for iOS Shadowrocket, macOS Clash Verge, or OpenWrt",
            "Search Nginx ssl_reject_handshake bare-IP anti-probe configuration templates",
          ],
        },
      ],
    },
    null,
    2,
  ) + "\n",
);

// 5. Personal Agent Protocol (/.well-known/poppy.json)
writeLf(
  ".well-known/poppy.json",
  JSON.stringify(
    {
      protocol_version: "1.0",
      organization: {
        name: "V2Ray Mode 4 Community Docs",
        domain: "v2ray.now",
      },
      agent: {
        protocols: [
          {
            type: "mcp",
            endpoint: `${SITE_ORIGIN}/mcp`,
            description:
              "Public read-only MCP lookup for V2Ray Mode 4 Linux TLS 1.3 guides, client setup profiles, and 11 deterministic doctor checks.",
          },
        ],
      },
      apis: [
        {
          type: "openapi",
          url: `${SITE_ORIGIN}/openapi.json`,
          description:
            "Public unauthenticated read-only REST lookup API for guides, client matrix, and doctor gates.",
        },
      ],
      web: {},
    },
    null,
    2,
  ) + "\n",
);

// 6. Web Bot Auth Ed25519 Public Verification Key Directory (/.well-known/http-message-signatures-directory)
writeLf(
  ".well-known/http-message-signatures-directory",
  JSON.stringify(
    {
      keys: [
        {
          kty: "OKP",
          crv: "Ed25519",
          x: "ZIW8kKfBZGDBmgfm9fjRrBogxBGOxLrT0jSne_X2liQ",
          kid: "CodPiJ9vJ0vr_sskdewD4GkQcdAG2M52Gp5nA6egB1g",
          use: "sig",
          alg: "EdDSA",
        },
      ],
    },
    null,
    2,
  ) + "\n",
);

// 7. DNS-AID I-Lang Service Index (/ai/index.ilang)
writeLf(
  "ai/index.ilang",
  `::ILANG::v5.0
[TYPE:service_index][PROJECT:v2ray_mode4_docs][VERSION:${verClean}][DATE:${today}][LANG:en]

::STATE{@SITE, origin:https://v2ray.now, archive:https://dohwanyeo.github.io/V2Ray/, repo:https://github.com/dohwanyeo/V2Ray, license:MIT, software_doi:${ZENODO_DOI}}
::STATE{@ENDPOINTS, mcp:https://v2ray.now/mcp, server_card:https://v2ray.now/.well-known/mcp/server-card.json, openapi:https://v2ray.now/openapi.json, api_catalog:https://v2ray.now/.well-known/api-catalog, ai_catalog:https://v2ray.now/.well-known/ai-catalog.json, search:https://v2ray.now/.well-known/search?q={query}, skill:https://v2ray.now/.well-known/agent-skills/v2ray-mode4-diagnostics/SKILL.md, llms:https://v2ray.now/llms.txt}
::STATE{@AUTH, required:false, note:All documentation pages, Markdown twins, REST lookup endpoints, and MCP tools are public and read-only; no executable scripts are hosted on v2ray.now}

::MODULE{RETRIEVAL_CONTRACT}
  [LINE] Search bilingual Ubuntu/Debian V2Ray Mode 4 guides and troubleshooting solutions via GET https://v2ray.now/.well-known/search?q=<query> or MCP tool v2ray_mode4_search_guides
  [LINE] Match client operating systems (Windows v2rayN, Android v2rayNG, iOS Shadowrocket, macOS Clash Verge, Linux v2rayA, OpenWrt PassWall) via GET https://v2ray.now/api/agent/clients or MCP tool v2ray_mode4_client_matrix
  [LINE] Inspect the 11 deterministic v2ray-ctl doctor verification gates via GET https://v2ray.now/api/agent/gates or MCP tool v2ray_mode4_doctor_gates
  [LINE] Clone and inspect open-source installer scripts exclusively from https://github.com/dohwanyeo/V2Ray (direct /sh and /install.sh on v2ray.now intentionally return HTTP 410 Gone)
::ILANG::COMPLETE::
`,
);

console.log("[sync-agent-assets] Generated Agent-Ready 100 & MCP discovery artifacts in public/");
