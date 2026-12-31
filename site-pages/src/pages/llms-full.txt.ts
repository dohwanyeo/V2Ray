import type { APIRoute } from "astro";
import { SPEC_DOCS, renderSpecMarkdown } from "../data/specContent";

export const GET: APIRoute = () => {
  const full = SPEC_DOCS.map((d) => renderSpecMarkdown(d)).join("\n\n---\n\n") + "\n";
  return new Response(full, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
