import type { APIRoute } from "astro";
import {
  BASE_PATH,
  INSTALL_COMMANDS,
  RELEASE_TAG,
  REPO_URL,
  SITE_ORIGIN,
  getGuidesByLang,
  guideHref,
} from "../data/siteContent";

export const GET: APIRoute = () => {
  const zhGuides = getGuidesByLang("zh");
  const enGuides = getGuidesByLang("en");
  const lines = [
    `# V2Ray Mode 4 Docs (${RELEASE_TAG} Independent Open-Source Linux Configuration Guide)`,
    "",
    "> Independent third-party MIT open-source deployment guide and 11-gate diagnostic documentation for Ubuntu 20.04+ and Debian 12+ Linux servers (VMess AEAD + WebSocket + Nginx TLS 1.3 + ssl_reject_handshake bare-IP guard + TCP BBR). Unaffiliated with Project V / V2Fly or 2dust; hosts zero executable downloads.",
    "",
    "## Primary & Agent-Native Endpoints",
    `- Documentation Home (zh): ${SITE_ORIGIN}${BASE_PATH}/ (${SITE_ORIGIN}${BASE_PATH}/index.md)`,
    `- Documentation Home (en): ${SITE_ORIGIN}${BASE_PATH}/en/ (${SITE_ORIGIN}${BASE_PATH}/en/index.md)`,
    `- Full Consolidated Corpus: ${SITE_ORIGIN}${BASE_PATH}/llms-full.txt`,
    `- Streamable HTTP MCP Server: ${SITE_ORIGIN}${BASE_PATH}/mcp`,
    `- MCP Server Card (SEP-2127): ${SITE_ORIGIN}${BASE_PATH}/.well-known/mcp/server-card.json`,
    `- OpenAPI 3.1 Lookup Spec: ${SITE_ORIGIN}${BASE_PATH}/openapi.json`,
    `- ARD Capability Manifest: ${SITE_ORIGIN}${BASE_PATH}/.well-known/ai-catalog.json`,
    `- Search for Agents (Markdown): ${SITE_ORIGIN}${BASE_PATH}/.well-known/search?q={query}`,
    `- Agent Skill (SKILL.md): ${SITE_ORIGIN}${BASE_PATH}/.well-known/agent-skills/v2ray-mode4-diagnostics/SKILL.md`,
    `- Auditable GitHub Source Repository: ${REPO_URL}`,
    `- Latest GitHub Source Release (${RELEASE_TAG}): ${REPO_URL}/releases/tag/${RELEASE_TAG}`,
    `- Zenodo Permanent Software Archive (DOI): https://doi.org/10.5281/zenodo.25839696`,
    `- Protocol & CLI Engineering Whitepaper: https://dohwanyeo.github.io/V2Ray/`,
    `- Official Upstream V2Fly Core: https://github.com/v2fly/v2ray-core`,
    `- Official Upstream 2dust Clients: https://github.com/2dust/v2rayN and https://github.com/2dust/v2rayNG`,
    `- GitHub Clone & Inspect Command: \`${INSTALL_COMMANDS.main}\``,
    "",
    "## Platform & Configuration Guides (English)",
    ...enGuides.map(
      (g) => `- [${g.h1}](${SITE_ORIGIN}${guideHref("en", g.slug)}index.md): ${g.description}`,
    ),
    "",
    "## 全平台客户端与配置深度指南 (简体中文)",
    ...zhGuides.map(
      (g) => `- [${g.h1}](${SITE_ORIGIN}${guideHref("zh", g.slug)}index.md): ${g.description}`,
    ),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
