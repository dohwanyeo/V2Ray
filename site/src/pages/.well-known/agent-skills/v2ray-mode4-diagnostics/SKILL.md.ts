import type { APIRoute } from "astro";
import { SKILL_MARKDOWN } from "../index.json";

export const GET: APIRoute = () => {
  return new Response(SKILL_MARKDOWN, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
