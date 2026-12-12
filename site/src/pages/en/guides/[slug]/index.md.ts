import type { APIRoute } from "astro";
import { getGuide, getGuidesByLang, renderGuideMarkdown } from "../../../../data/siteContent";

export function getStaticPaths() {
  return getGuidesByLang("en").map((g) => ({
    params: { slug: g.slug },
  }));
}

export const GET: APIRoute = ({ params }) => {
  const guide = getGuide("en", String(params.slug));
  return new Response(renderGuideMarkdown(guide), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
