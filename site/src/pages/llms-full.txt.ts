import type { APIRoute } from "astro";
import { GUIDES, renderGuideMarkdown, renderHomeMarkdown } from "../data/siteContent";

export const GET: APIRoute = () => {
  const parts: string[] = [
    renderHomeMarkdown("en"),
    "\n---\n",
    renderHomeMarkdown("zh"),
  ];
  for (const g of GUIDES) {
    parts.push("\n---\n");
    parts.push(renderGuideMarkdown(g));
  }
  return new Response(parts.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
