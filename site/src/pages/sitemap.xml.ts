import type { APIRoute } from "astro";
import { BASE_PATH, SITE_ORIGIN, getGuidesByLang, guideHref } from "../data/siteContent";

export const GET: APIRoute = () => {
  const slugs = getGuidesByLang("zh").map((g) => g.slug);
  const pairs = [
    {
      zh: `${SITE_ORIGIN}${BASE_PATH}/`,
      en: `${SITE_ORIGIN}${BASE_PATH}/en/`,
      priority: "1.0",
    },
    ...slugs.map((slug) => ({
      zh: `${SITE_ORIGIN}${guideHref("zh", slug)}`,
      en: `${SITE_ORIGIN}${guideHref("en", slug)}`,
      priority: "0.9",
    })),
  ];

  const entries: string[] = [];
  for (const p of pairs) {
    for (const loc of [p.zh, p.en]) {
      entries.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>2026-12-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${p.priority}</priority>
    <xhtml:link rel="alternate" hreflang="zh" href="${p.zh}"/>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${p.zh}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${p.en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${p.en}"/>
  </url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
