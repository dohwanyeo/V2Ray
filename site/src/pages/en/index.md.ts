import type { APIRoute } from "astro";
import { renderHomeMarkdown } from "../../data/siteContent";

export const GET: APIRoute = () => {
  return new Response(renderHomeMarkdown("en"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
