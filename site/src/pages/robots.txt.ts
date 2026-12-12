import type { APIRoute } from "astro";
import { BASE_PATH, SPEC_ORIGIN } from "../data/specContent";

export const GET: APIRoute = () => {
  const txt = [
    "User-agent: *",
    "User-agent: Googlebot",
    "User-agent: Bingbot",
    "User-agent: GPTBot",
    "User-agent: OAI-SearchBot",
    "User-agent: ChatGPT-User",
    "User-agent: ClaudeBot",
    "User-agent: PerplexityBot",
    "Allow: /",
    "Content-Signal: search=yes, ai-input=yes, ai-train=yes",
    "",
    `Sitemap: ${SPEC_ORIGIN}${BASE_PATH}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(txt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
