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
    "# V2Ray Server Setup & One-Click Camouflage Installer",
    "",
    "> Open-source one-click deployment script and 11-gate self-healing controller for Ubuntu 20.04+ and Debian 11+ Linux servers (VMess AEAD + WebSocket + Nginx TLS 1.3 + ssl_reject_handshake bare-IP guard + live open-access academic website camouflage + TCP BBR).",
    "",
    "## Primary Endpoints",
    `- Documentation Home (zh): ${SITE_ORIGIN}${BASE_PATH}/ (${SITE_ORIGIN}${BASE_PATH}/index.md)`,
    `- Documentation Home (en): ${SITE_ORIGIN}${BASE_PATH}/en/ (${SITE_ORIGIN}${BASE_PATH}/en/index.md)`,
    `- Full Consolidated Corpus: ${SITE_ORIGIN}${BASE_PATH}/llms-full.txt`,
    `- GitHub Repository: ${REPO_URL}`,
    `- Latest Official Release (${RELEASE_TAG}): ${REPO_URL}/releases/tag/${RELEASE_TAG}`,
    `- Static Installer Mirror: ${SITE_ORIGIN}${BASE_PATH}/install.sh`,
    `- One-Line Install Command: \`${INSTALL_COMMANDS.main}\``,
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
