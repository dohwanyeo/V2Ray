import type { APIRoute } from "astro";
import { SITE_ORIGIN } from "../data/siteContent";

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
  let robots = `User-agent: *\n${signalLine}\nAllow: /\n\n`;
  for (const bot of aiBots) {
    robots += `User-agent: ${bot}\n${signalLine}\nAllow: /\n\n`;
  }
  robots += `Agentmap: ${SITE_ORIGIN}/.well-known/ai-catalog.json\n`;
  robots += `Sitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
  return new Response(robots, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
