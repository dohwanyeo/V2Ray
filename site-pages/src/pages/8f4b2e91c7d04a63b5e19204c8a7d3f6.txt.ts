import type { APIRoute } from "astro";
import { INDEXNOW_KEY } from "../data/specContent";

export const GET: APIRoute = () => {
  return new Response(INDEXNOW_KEY + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
