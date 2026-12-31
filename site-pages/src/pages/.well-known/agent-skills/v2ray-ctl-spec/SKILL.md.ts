import type { APIRoute } from "astro";
import { SPEC_SKILL_MD } from "../index.json";

export const GET: APIRoute = () => {
  return new Response(SPEC_SKILL_MD, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
