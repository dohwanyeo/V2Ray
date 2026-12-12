import type { APIRoute } from "astro";
import { BASE_PATH, SITE_ORIGIN } from "../data/siteContent";

export const GET: APIRoute = () => {
  const txt = [
    "User-agent: *",
    "Allow: /",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    `Sitemap: ${SITE_ORIGIN}${BASE_PATH}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(txt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
