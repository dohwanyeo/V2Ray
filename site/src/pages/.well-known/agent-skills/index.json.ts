import type { APIRoute } from "astro";
import { BASE_PATH, RELEASE_TAG, REPO_URL, SITE_ORIGIN } from "../../../data/siteContent";

export const GET: APIRoute = () => {
  const doc = {
    schema_version: "1.0",
    name: "v2ray-mode4-controller",
    version: RELEASE_TAG,
    description:
      "Read-only documentation and deterministic 11-gate diagnostic reference for V2Ray Mode 4 (VMess AEAD + WebSocket + Nginx TLS 1.3 + ssl_reject_handshake + BBR).",
    repository: REPO_URL,
    documentation_url: `${SITE_ORIGIN}${BASE_PATH}/`,
    llms_txt: `${SITE_ORIGIN}${BASE_PATH}/llms.txt`,
    llms_full_txt: `${SITE_ORIGIN}${BASE_PATH}/llms-full.txt`,
    skills: [
      {
        id: "audit-v2ray-mode4",
        title: "Audit and Self-Heal V2Ray Mode 4 Linux Deployment",
        summary:
          "Run v2ray-ctl doctor --json over authorized SSH, redact local secrets, run idempotent v2ray-ctl fix if any of the 11 deterministic gates fail, and re-verify 11/11 pass.",
        guide_url: `${SITE_ORIGIN}${BASE_PATH}/en/guides/self-healing-and-ai-doctor/index.md`,
      },
    ],
  };
  return new Response(JSON.stringify(doc, null, 2) + "\n", {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
