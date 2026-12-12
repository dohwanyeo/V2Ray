import type { APIRoute } from "astro";
import { SPEC_ORIGIN, getSpecsByLang, specHref } from "../data/specContent";

export const GET: APIRoute = () => {
  const slugs = getSpecsByLang("zh").map((d) => d.slug);
  const items: string[] = [];

  for (const slug of slugs) {
    const zhUrl = `${SPEC_ORIGIN}${specHref("zh", slug)}`;
    const enUrl = `${SPEC_ORIGIN}${specHref("en", slug)}`;
    const prio = slug === "" ? "1.0" : "0.9";

    for (const loc of [zhUrl, enUrl]) {
      items.push(
        `  <url>`,
        `    <loc>${loc}</loc>`,
        `    <lastmod>2026-12-11</lastmod>`,
        `    <changefreq>weekly</changefreq>`,
        `    <priority>${prio}</priority>`,
        `    <xhtml:link rel="alternate" hreflang="zh" href="${zhUrl}" />`,
        `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhUrl}" />`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
        `  </url>`
      );
    }
  }

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    ...items,
    `</urlset>`,
    ``,
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
