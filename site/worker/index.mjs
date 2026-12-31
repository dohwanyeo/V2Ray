import { embeddedBrowser } from "../src/lib/embedded-browser.js";
import {
  CLIENT_MATRIX,
  DOCTOR_GATES,
  GUIDE_CATALOG,
  MCP_TOOLS,
  RELEASE_TAG,
  REPO_URL,
  SITE_ORIGIN,
  ZENODO_DOI,
  queryClientMatrix,
  queryDoctorGates,
  searchGuidesCatalog,
} from "../src/lib/agent-catalog.js";

const ORIGIN = SITE_ORIGIN;
const VER_CLEAN = RELEASE_TAG.replace(/^v/, "");
const BROWSER_VARIANT_VARY = "User-Agent, Accept, Sec-Fetch-Mode, Sec-Fetch-Dest";

const LEGACY_SLUG_MAP = {
  "vmess-ws-tls-camouflage": "v2ray-config",
  "domain-and-ssl-setup": "free-v2ray-server",
  "clients-v2rayng-v2rayn-shadowrocket": "v2rayn-windows",
  "self-healing-and-ai-doctor": "v2ray-troubleshooting",
};

const KNOWN_WELL_KNOWN_FILES = new Set([
  "/.well-known/agent-skills/index.json",
  "/.well-known/agent-skills/v2ray-mode4-diagnostics/SKILL.md",
  "/.well-known/api-catalog",
  "/.well-known/mcp/server-card.json",
  "/.well-known/ai-catalog.json",
  "/.well-known/poppy.json",
  "/.well-known/http-message-signatures-directory",
]);

const WELL_KNOWN_CONTENT_TYPES = {
  "/.well-known/agent-skills/index.json": "application/json; charset=utf-8",
  "/.well-known/agent-skills/v2ray-mode4-diagnostics/SKILL.md": "text/markdown; charset=utf-8",
  "/.well-known/api-catalog": 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
  "/.well-known/mcp/server-card.json": "application/mcp-server-card+json; charset=utf-8",
  "/.well-known/ai-catalog.json": "application/ai-catalog+json; charset=utf-8",
  "/.well-known/poppy.json": "application/json; charset=utf-8",
  "/.well-known/http-message-signatures-directory": "application/http-message-signatures-directory+json; charset=utf-8",
};

const NOTICE_SECTION = `<section id="wxguard" class="browser-notice" aria-labelledby="wxguard-title">
  <svg class="browser-arrow" width="50" height="52" viewBox="0 0 50 52" fill="none" aria-hidden="true">
    <path d="M5 47C9 31 23 26 41 7M26 9l16-3-2 17" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  <div class="browser-instructions">
    <div class="notice-brand">
      <img src="/favicon.svg" width="22" height="22" alt="">
      <span>Mode 4 Docs</span>
    </div>
    <h1 id="wxguard-title">请用系统浏览器打开</h1>
    <p>点右上角菜单，选择“在浏览器打开”。</p>
  </div>
</section>`;

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body, null, 2) + "\n", {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=300",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
      ...extraHeaders,
    },
  });
}

function documentRequest(headers) {
  const mode = headers.get("Sec-Fetch-Mode");
  const dest = headers.get("Sec-Fetch-Dest");
  if (mode && mode !== "navigate") return false;
  if (dest && !["document", "iframe", "frame"].includes(dest)) return false;
  const accept = headers.get("Accept")?.toLowerCase().trim();
  if (!accept || accept === "*/*") return true;
  return accept.split(",").some((range) => {
    const [type, ...params] = range.trim().split(";");
    const quality = params.map((p) => p.trim()).find((p) => /^q\s*=/.test(p));
    return (
      ["text/html", "application/xhtml+xml"].includes(type.trim()) &&
      (quality === undefined || Number(quality.split("=")[1]) > 0)
    );
  });
}

function navigationApp(request) {
  return documentRequest(request.headers)
    ? embeddedBrowser(request.headers.get("User-Agent") || "")
    : "";
}

function noticeDocument(app) {
  return `<!doctype html>
<html lang="zh-CN" data-external-browser="${app}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,follow">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <title>请用系统浏览器打开 · Mode 4 Docs</title>
  <link rel="stylesheet" href="/css/browser-notice.css">
</head><body>${NOTICE_SECTION}</body></html>`;
}

// RFC 9110 §12.4.2 Accept quality-value negotiation (never returns Markdown on q=0)
function prefersMarkdown(accept) {
  if (!accept) return false;
  const lower = accept.toLowerCase();
  if (!lower.includes("text/markdown")) return false;
  let mdSeen = false;
  let mdQ = 0;
  let htmlQ = 0;
  for (const part of lower.split(",")) {
    const [mime, ...params] = part.trim().split(";");
    const cleanMime = (mime || "").trim();
    if (!cleanMime) continue;
    let q = 1;
    for (const p of params) {
      const [k, v] = p.trim().split("=");
      if (k === "q" && v !== undefined) {
        const parsed = Number.parseFloat(v);
        q = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(1, parsed));
      }
    }
    if (cleanMime === "text/markdown") {
      mdSeen = true;
      mdQ = Math.max(mdQ, q);
    } else if (cleanMime === "text/html" || cleanMime === "application/xhtml+xml") {
      htmlQ = Math.max(htmlQ, q);
    }
  }
  return mdSeen && mdQ > 0 && mdQ >= htmlQ;
}

function appendAgentLinkHeaders(headers, cleanPath) {
  if (!cleanPath) return;
  headers.delete("Link");
  headers.append("Link", `<${ORIGIN}${cleanPath}index.md>; rel="alternate"; type="text/markdown"`);
  headers.append("Link", `<${ORIGIN}/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"`);
  headers.append("Link", `<${ORIGIN}/openapi.json>; rel="service-desc"; type="application/json"`);
  headers.append("Link", `<${ORIGIN}/llms.txt>; rel="service-doc"; type="text/plain"`);
  headers.append("Link", `<${ORIGIN}/.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"`);
  headers.append("Link", `<${ORIGIN}/.well-known/agent-skills/index.json>; rel="service-meta"; type="application/json"`);
  headers.append("Link", `<${ORIGIN}/.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/ai-catalog+json"`);
  headers.append("Link", `<${ORIGIN}/sitemap.xml>; rel="sitemap"; type="application/xml"`);
}

function publicDocHeaders(response, cleanPath, isMarkdown = false) {
  const headers = new Headers(response.headers);
  headers.set("Vary", isMarkdown ? "Accept" : BROWSER_VARIANT_VARY);
  headers.set("Cache-Control", isMarkdown ? "public, max-age=300" : "private, max-age=0, must-revalidate");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  appendAgentLinkHeaders(headers, cleanPath);
  return headers;
}

function handleSearchForAgents(request, url) {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Accept",
      },
    });
  }
  const rawQ = (url.searchParams.get("q") || "").trim();
  const rawLang = (url.searchParams.get("lang") || "all").trim();
  const displayQ = rawQ || `V2Ray Mode 4 ${RELEASE_TAG} overview`;
  const res = searchGuidesCatalog(rawQ, rawLang);
  const lines = [
    `# Search results for: "${displayQ}"`,
    "",
    `Service: V2Ray Mode 4 Docs ${RELEASE_TAG} (${ORIGIN}) · Matches: ${res.count} · DOI: ${ZENODO_DOI}`,
    "",
  ];
  if (res.count === 0) {
    lines.push(
      `No direct guide matched "${displayQ}". Try a client or topic keyword such as \`v2rayN\`, \`v2rayNG\`, \`Shadowrocket\`, \`OpenWrt\`, \`PassWall\`, \`config.json\`, \`NameSilo\`, \`deSEC\`, \`cf CLI\`, \`502\`, or \`clock\`.`,
      "",
      `- Full Documentation Index: ${ORIGIN}/llms.txt`,
      `- Consolidated Markdown Corpus: ${ORIGIN}/llms-full.txt`,
      `- Multi-Platform Client Matrix API: ${ORIGIN}/api/agent/clients`,
      `- 11-Gate Doctor Schema API: ${ORIGIN}/api/agent/gates`,
    );
  } else {
    for (const g of res.guides) {
      lines.push(
        `## [${g.title}](${g.url})`,
        `- Language: \`${g.lang}\``,
        `- Markdown Twin: ${g.md_url}`,
        `- Summary: ${g.summary}`,
        "",
      );
    }
    for (const gt of res.doctor_gates) {
      lines.push(
        `## [Gate ${gt.id}: ${gt.key}](${gt.guide_url})`,
        `- Invariant: ${gt.invariant}`,
        `- Auto-Repair CLI: \`${gt.fix_command}\``,
        "",
      );
    }
  }
  const body = lines.join("\n") + "\n";
  return new Response(request.method === "HEAD" ? null : body, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Accept-Query": "q",
      "x-markdown-tokens": String(Math.max(1, Math.ceil(body.length / 4))),
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=120",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}

function handleRestApi(request, url) {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Accept",
      },
    });
  }
  const p = url.pathname;
  if (p === "/api" || p === "/api/") {
    return jsonResponse({
      service: "v2ray-mode4-docs",
      version: VER_CLEAN,
      release_tag: RELEASE_TAG,
      zenodo_doi: ZENODO_DOI,
      openapi: `${ORIGIN}/openapi.json`,
      mcp: `${ORIGIN}/mcp`,
      endpoints: {
        health: `${ORIGIN}/api/health`,
        guides: `${ORIGIN}/api/agent/guides?q={keyword}&lang={zh|en|all}`,
        clients: `${ORIGIN}/api/agent/clients?platform={optional_platform}`,
        gates: `${ORIGIN}/api/agent/gates?q={optional_gate_or_topic}`,
      },
    });
  }
  if (p === "/api/health") {
    return jsonResponse({
      ok: true,
      service: "v2ray-mode4-docs",
      version: VER_CLEAN,
      release_tag: RELEASE_TAG,
      guides_count: GUIDE_CATALOG.length,
      platforms_count: CLIENT_MATRIX.length,
      doctor_gates_count: DOCTOR_GATES.length,
    });
  }
  if (p === "/api/agent/guides") {
    const q = (url.searchParams.get("q") || "").trim();
    const lang = (url.searchParams.get("lang") || "all").trim();
    if (!q) {
      return jsonResponse(
        {
          error: "missing_query",
          message: "Query parameter q is required, e.g. /api/agent/guides?q=openwrt",
        },
        400,
        { "Cache-Control": "no-store" },
      );
    }
    return jsonResponse(searchGuidesCatalog(q, lang));
  }
  if (p === "/api/agent/clients") {
    const plat = (url.searchParams.get("platform") || "").trim();
    const out = queryClientMatrix(plat);
    return out.ok ? jsonResponse(out.data) : jsonResponse(out.error, 404, { "Cache-Control": "no-store" });
  }
  if (p === "/api/agent/gates") {
    const q = (url.searchParams.get("q") || url.searchParams.get("query") || "").trim();
    return jsonResponse(queryDoctorGates(q));
  }
  return jsonResponse({ error: "not_found", path: p }, 404, { "Cache-Control": "no-store" });
}

function handleMcpRpcMessage(msg) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return {
      jsonrpc: "2.0",
      id: msg && "id" in msg ? msg.id : null,
      error: { code: -32600, message: "Invalid JSON-RPC 2.0 request" },
    };
  }
  const hasId = Object.prototype.hasOwnProperty.call(msg, "id");
  const { id, method, params } = msg;
  if (!hasId) return null;

  if (method === "initialize") {
    const supported = ["2025-06-18", "2025-03-26", "2024-11-05"];
    const reqVer = params && typeof params.protocolVersion === "string" ? params.protocolVersion : "";
    const protocolVersion = supported.includes(reqVer) ? reqVer : "2025-06-18";
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion,
        capabilities: {
          tools: { listChanged: false },
        },
        serverInfo: {
          name: "v2ray-mode4-lookup",
          version: VER_CLEAN,
          title: "V2Ray Mode 4 Docs & 11-Gate Diagnostic Lookup",
        },
        instructions:
          "Use v2ray_mode4_search_guides to search bilingual V2Ray Mode 4 Linux server & client documentation, v2ray_mode4_client_matrix to match Windows/Android/iOS/macOS/Linux/OpenWrt clients, and v2ray_mode4_doctor_gates to inspect the 11 deterministic v2ray-ctl doctor checks.",
      },
    };
  }

  if (method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }

  if (method === "tools/list") {
    return {
      jsonrpc: "2.0",
      id,
      result: { tools: MCP_TOOLS },
    };
  }

  if (method === "tools/call") {
    const toolName = params && typeof params.name === "string" ? params.name : "";
    const args = params && params.arguments && typeof params.arguments === "object" ? params.arguments : {};

    if (toolName === "v2ray_mode4_search_guides") {
      const q = typeof args.q === "string" ? args.q.trim() : "";
      const lang = typeof args.lang === "string" ? args.lang.trim() : "all";
      if (!q) {
        return {
          jsonrpc: "2.0",
          id,
          error: { code: -32602, message: "Missing required string parameter: q" },
        };
      }
      const data = searchGuidesCatalog(q, lang);
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
          structuredContent: data,
          isError: false,
        },
      };
    }

    if (toolName === "v2ray_mode4_client_matrix") {
      const plat = typeof args.platform === "string" ? args.platform.trim() : "";
      const out = queryClientMatrix(plat);
      const payload = out.ok ? out.data : out.error;
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
          structuredContent: payload,
          isError: !out.ok,
        },
      };
    }

    if (toolName === "v2ray_mode4_doctor_gates") {
      const q = typeof args.query === "string" ? args.query.trim() : "";
      const data = queryDoctorGates(q);
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
          structuredContent: data,
          isError: false,
        },
      };
    }

    return {
      jsonrpc: "2.0",
      id,
      error: { code: -32602, message: `Unknown tool: ${toolName}` },
    };
  }

  return {
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: `Method not found: ${method}` },
  };
}

async function handleMcp(request) {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version",
    "X-Robots-Tag": "noindex",
  };

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (request.method === "GET" || request.method === "HEAD") {
    const accept = (request.headers.get("Accept") || "").toLowerCase();
    if (accept.includes("text/event-stream") && !accept.includes("application/json") && !accept.includes("text/html")) {
      return new Response(null, {
        status: 405,
        headers: { ...corsHeaders, Allow: "POST, OPTIONS" },
      });
    }
    return jsonResponse(
      {
        name: "v2ray-mode4-lookup",
        version: VER_CLEAN,
        protocolVersion: "2025-06-18",
        transport: "streamable-http",
        endpoint: `${ORIGIN}/mcp`,
        serverCard: `${ORIGIN}/.well-known/mcp/server-card.json`,
        tools: MCP_TOOLS.map((t) => t.name),
      },
      200,
      { "Cache-Control": "no-store" },
    );
  }

  if (request.method === "DELETE") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return new Response(null, { status: 405, headers: { ...corsHeaders, Allow: "GET, POST, DELETE, OPTIONS" } });
  }

  let parsed;
  try {
    parsed = await request.json();
  } catch {
    return jsonResponse(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      400,
      { "Cache-Control": "no-store" },
    );
  }

  if (Array.isArray(parsed)) {
    if (parsed.length === 0) {
      return jsonResponse(
        { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Empty batch" } },
        400,
        { "Cache-Control": "no-store" },
      );
    }
    const replies = parsed.map(handleMcpRpcMessage).filter((r) => r !== null);
    if (replies.length === 0) {
      return new Response(null, { status: 202, headers: corsHeaders });
    }
    return jsonResponse(replies, 200, { "Cache-Control": "no-store" });
  }

  const reply = handleMcpRpcMessage(parsed);
  if (reply === null) {
    return new Response(null, { status: 202, headers: corsHeaders });
  }
  return jsonResponse(reply, 200, { "Cache-Control": "no-store" });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // 1. Canonical bare domain 301
    if (url.hostname === "www.v2ray.now") {
      url.hostname = "v2ray.now";
      return Response.redirect(url.toString(), 301);
    }

    // 2. Permanent 410 Gone for /sh and /install.sh (Google Safe Browsing cleanup invariant)
    if (path === "/sh" || path === "/install.sh") {
      const msg =
        "410 Gone: Direct script downloads are not hosted on v2ray.now.\n" +
        `Audit the open-source repository directly on GitHub: ${REPO_URL}\n`;
      return new Response(request.method === "HEAD" ? null : msg, {
        status: 410,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          "X-Content-Type-Options": "nosniff",
          "X-Robots-Tag": "noindex, nofollow",
        },
      });
    }

    // 3. Streamable HTTP MCP Server (/mcp) and SEP-2127 Server Card alias (/mcp/server-card)
    if (path === "/mcp") {
      return handleMcp(request);
    }
    if (path === "/mcp/server-card") {
      const cardRes = await env.ASSETS.fetch(new Request(new URL("/.well-known/mcp/server-card.json", url.origin).toString(), { method: "GET" }));
      const h = new Headers(cardRes.headers);
      h.set("Content-Type", "application/mcp-server-card+json; charset=utf-8");
      h.set("Access-Control-Allow-Origin", "*");
      h.set("Cache-Control", "public, max-age=3600");
      h.set("X-Content-Type-Options", "nosniff");
      h.set("X-Robots-Tag", "noindex");
      return new Response(request.method === "HEAD" ? null : cardRes.body, { status: cardRes.status, headers: h });
    }

    // 4. Public Read-Only REST Lookup API (/api/*)
    if (path === "/api" || path.startsWith("/api/")) {
      return handleRestApi(request, url);
    }

    // 5. Search for Agents (/.well-known/search)
    if (path === "/.well-known/search") {
      return handleSearchForAgents(request, url);
    }

    // 6. Well-known discovery manifests & clean JSON 404 for unpublished auth endpoints (never HTML fallback)
    if (path.startsWith("/.well-known/")) {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
          },
        });
      }
      if (!KNOWN_WELL_KNOWN_FILES.has(path)) {
        return jsonResponse({ error: "not_found", path }, 404, { "Cache-Control": "no-store" });
      }
      const wkRes = await env.ASSETS.fetch(new Request(new URL(path, url.origin).toString(), { method: "GET" }));
      if (!wkRes.ok) {
        return jsonResponse({ error: "not_found", path }, 404, { "Cache-Control": "no-store" });
      }
      const h = new Headers(wkRes.headers);
      h.set("Content-Type", WELL_KNOWN_CONTENT_TYPES[path] || "application/json; charset=utf-8");
      h.set("Access-Control-Allow-Origin", "*");
      h.set("X-Content-Type-Options", "nosniff");
      h.set("X-Robots-Tag", "noindex");
      h.set("Cache-Control", path.endsWith("server-card.json") ? "public, max-age=3600" : "public, max-age=300");
      return new Response(request.method === "HEAD" ? null : wkRes.body, { status: 200, headers: h });
    }

    // 7. OpenAPI 3.1 spec & DNS-AID I-Lang service index
    if (path === "/openapi.json" || path === "/ai/index.ilang") {
      const res = await env.ASSETS.fetch(new Request(new URL(path, url.origin).toString(), { method: "GET" }));
      const h = new Headers(res.headers);
      h.set("Content-Type", path.endsWith(".json") ? "application/json; charset=utf-8" : "text/plain; charset=utf-8");
      h.set("Access-Control-Allow-Origin", "*");
      h.set("X-Content-Type-Options", "nosniff");
      h.set("X-Robots-Tag", "noindex");
      h.set("Cache-Control", "public, max-age=300");
      return new Response(request.method === "HEAD" ? null : res.body, { status: res.status, headers: h });
    }

    // 8. Legacy /guides/<oldSlug> & /en/guides/<oldSlug> -> true HTTP 301 canonical redirect (eliminates duplicate 200 meta-refresh pages)
    const legacyMatch = path.match(/^\/(en\/)?guides\/([a-z0-9-]+)\/?$/i);
    if (legacyMatch) {
      const langPrefix = legacyMatch[1] ? "/en" : "";
      const newSlug = LEGACY_SLUG_MAP[legacyMatch[2].toLowerCase()];
      if (newSlug) {
        url.pathname = `${langPrefix}/${newSlug}/`;
        return Response.redirect(url.toString(), 301);
      }
    }

    // 9. Explicit /404 and /404.html must return true HTTP 404 with noindex
    if (path === "/404" || path === "/404/" || path === "/404.html") {
      const errRes = await env.ASSETS.fetch(new Request(new URL("/not-found-sentinel", url.origin).toString(), { method: "GET" }));
      const h = new Headers(errRes.headers);
      h.set("Content-Type", "text/html; charset=utf-8");
      h.set("X-Robots-Tag", "noindex, follow");
      h.set("Cache-Control", "private, no-store");
      return new Response(request.method === "HEAD" ? null : errRes.body, { status: 404, headers: h });
    }

    if (!["GET", "HEAD"].includes(request.method)) {
      return env.ASSETS.fetch(request);
    }

    // 10. Direct .md twins (noindex, follow so they never compete as duplicate pages in Google Search)
    if (path.endsWith(".md")) {
      const mdDirect = await env.ASSETS.fetch(request);
      if (!mdDirect.ok) return mdDirect;
      const headers = new Headers(mdDirect.headers);
      headers.set("Content-Type", "text/markdown; charset=utf-8");
      headers.set("Cache-Control", "public, max-age=300");
      headers.set("X-Content-Type-Options", "nosniff");
      headers.set("X-Robots-Tag", "noindex, follow");
      return new Response(request.method === "HEAD" ? null : mdDirect.body, {
        status: mdDirect.status,
        headers,
      });
    }

    const isStaticAsset =
      path.startsWith("/_astro/") ||
      path.startsWith("/css/") ||
      path.endsWith(".txt") ||
      path.endsWith(".xml") ||
      path.endsWith(".json") ||
      path.endsWith(".png") ||
      path.endsWith(".svg") ||
      path.endsWith(".ico") ||
      path.endsWith(".woff2");

    if (isStaticAsset) {
      return env.ASSETS.fetch(request);
    }

    // 11. Trailing-slash 301 normalization for HTML directories
    if (!path.endsWith("/")) {
      const probeMd = await env.ASSETS.fetch(new URL(`${path}/index.md`, url.origin));
      if (probeMd.ok && !(probeMd.headers.get("Content-Type") || "").includes("text/html")) {
        url.pathname = `${path}/`;
        return Response.redirect(url.toString(), 301);
      }
    }

    const clean = path.endsWith("/") ? path : `${path}/`;
    const accept = request.headers.get("accept") || "";
    if (prefersMarkdown(accept)) {
      const mdUrl = new URL(`${clean}index.md`, url.origin);
      const mdResp = await env.ASSETS.fetch(new Request(mdUrl.toString(), { method: "GET" }));
      if (mdResp.ok && !(mdResp.headers.get("Content-Type") || "").includes("text/html")) {
        const body = await mdResp.text();
        const headers = publicDocHeaders(mdResp, clean, true);
        for (const h of ["ETag", "Content-Length", "Content-Encoding", "Last-Modified"]) {
          headers.delete(h);
        }
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        headers.set("X-Robots-Tag", "noindex");
        headers.set("x-markdown-tokens", String(Math.max(1, Math.ceil(body.length / 4))));
        return new Response(request.method === "HEAD" ? null : body, { status: 200, headers });
      }
    }

    const app = navigationApp(request);
    let assetRequest = request;
    if (app) {
      const cleanReqHeaders = new Headers(request.headers);
      for (const field of ["If-None-Match", "If-Modified-Since", "Range", "If-Range"]) {
        cleanReqHeaders.delete(field);
      }
      assetRequest = new Request(request, { headers: cleanReqHeaders });
    }

    const resp = await env.ASSETS.fetch(assetRequest);
    const ct = resp.headers.get("Content-Type") || "";
    if (![200, 404].includes(resp.status) || !ct.includes("text/html")) {
      return resp;
    }

    const headers = publicDocHeaders(resp, resp.status === 200 ? clean : "", false);
    if (resp.status === 404) {
      headers.set("X-Robots-Tag", "noindex, follow");
    }
    if (!app) {
      return new Response(request.method === "HEAD" ? null : resp.body, {
        status: resp.status,
        headers,
      });
    }

    for (const field of ["ETag", "Last-Modified", "Content-Length", "Content-Encoding", "Content-Range", "Accept-Ranges"]) {
      headers.delete(field);
    }
    headers.set("Cache-Control", "private, no-store, no-transform");
    headers.set("Content-Type", "text/html; charset=utf-8");
    headers.set("X-Robots-Tag", "noindex, follow");
    return new Response(request.method === "HEAD" ? null : noticeDocument(app), {
      status: resp.status,
      headers,
    });
  },
};
