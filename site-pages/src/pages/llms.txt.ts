import type { APIRoute } from "astro";
import { BASE_PATH, MAIN_SITE_ORIGIN, RELEASE_TAG, REPO_URL, SPEC_ORIGIN, getSpecsByLang, specHref } from "../data/specContent";

export const GET: APIRoute = () => {
  const enSpecs = getSpecsByLang("en");
  const zhSpecs = getSpecsByLang("zh");

  const lines = [
    `# V2Ray Mode 4 Protocol & v2ray-ctl CLI Specification (${RELEASE_TAG})`,
    "",
    "> Open-source architecture whitepaper, Nginx ssl_reject_handshake threat model, ACME ECDSA P-256 DDNS state machine, and v2ray-ctl 11-gate JSON telemetry specification.",
    "",
    `Official Documentation & End-User Guides: ${MAIN_SITE_ORIGIN}/`,
    `Public Read-Only Streamable HTTP MCP Server: ${MAIN_SITE_ORIGIN}/mcp`,
    `Source Repository: ${REPO_URL}`,
    `Zenodo Permanent Software Archive (DOI): https://doi.org/10.5281/zenodo.25839696`,
    "",
    "## English Technical Specifications",
    ...enSpecs.map((d) => {
      const mdPath = d.slug ? `${SPEC_ORIGIN}${BASE_PATH}/en/${d.slug}/index.md` : `${SPEC_ORIGIN}${BASE_PATH}/en/index.md`;
      return `- [${d.h1}](${mdPath}): ${d.description}`;
    }),
    "",
    "## Chinese Technical Specifications (中文工程规范)",
    ...zhSpecs.map((d) => {
      const mdPath = d.slug ? `${SPEC_ORIGIN}${BASE_PATH}/${d.slug}/index.md` : `${SPEC_ORIGIN}${BASE_PATH}/index.md`;
      return `- [${d.h1}](${mdPath}): ${d.description}`;
    }),
    "",
    "## Canonical HTML Endpoints",
    ...enSpecs.map((d) => `- ${SPEC_ORIGIN}${specHref("en", d.slug)}`),
    ...zhSpecs.map((d) => `- ${SPEC_ORIGIN}${specHref("zh", d.slug)}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
