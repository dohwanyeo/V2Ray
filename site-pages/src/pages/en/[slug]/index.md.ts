import type { APIRoute, GetStaticPaths } from "astro";
import { getSpecsByLang, renderSpecMarkdown, type SpecDoc } from "../../../data/specContent";

export const getStaticPaths: GetStaticPaths = () => {
  return getSpecsByLang("en")
    .filter((d) => d.slug !== "")
    .map((doc) => ({
      params: { slug: doc.slug },
      props: { doc },
    }));
};

export const GET: APIRoute = ({ props }) => {
  const doc = (props as { doc: SpecDoc }).doc;
  return new Response(renderSpecMarkdown(doc), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
