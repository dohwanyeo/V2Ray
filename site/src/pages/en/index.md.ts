import type { APIRoute } from "astro";
import { getSpecDoc, renderSpecMarkdown } from "../../data/specContent";

export const GET: APIRoute = () => {
  const md = renderSpecMarkdown(getSpecDoc("en", ""));
  return new Response(md, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
