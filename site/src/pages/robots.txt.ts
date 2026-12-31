import type { APIRoute } from "astro";
import { BASE_PATH, SPEC_ORIGIN } from "../data/specContent";

export const GET: APIRoute = () => {
  const aiBots = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "Claude-SearchBot",
    "anthropic-ai",
    "PerplexityBot",
    "Google-Extended",
    "CCBot",
    "Bytespider",
    "Applebot-Extended",
    "meta-externalagent",
    "Amazonbot",
  ];
  const signalLine = "Content-Signal: search=yes, ai-input=yes, ai-train=yes";
  let txt = `User-agent: *\n${signalLine}\nAllow: /\n\n`;
  for (const bot of aiBots) {
    txt += `User-agent: ${bot}\n${signalLine}\nAllow: /\n\n`;
  }
  for (const sbot of ["Googlebot", "Bingbot"]) {
    txt += `User-agent: ${sbot}\nDisallow: ${BASE_PATH}/index.md\nDisallow: ${BASE_PATH}/*/index.md\nAllow: ${BASE_PATH}/\n\n`;
  }
  txt += `Sitemap: ${SPEC_ORIGIN}${BASE_PATH}/sitemap.xml\n`;

  return new Response(txt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
