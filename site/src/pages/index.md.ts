import type { APIRoute } from "astro";
import { getSpecDoc, renderSpecMarkdown } from "../data/specContent";

export const GET: APIRoute = () => {
  const md = renderSpecMarkdown(getSpecDoc("zh", ""));
  return new Response(md, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
