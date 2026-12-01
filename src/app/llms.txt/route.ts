import { SITE, SERVICES } from "@/lib/site";
import { getAllPosts } from "@/lib/blog";

// Machine-readable site map for AI answer engines (the llms.txt convention).
// The positioning and annotated key pages are hand-written; the service and
// article lists are generated from the same source of truth as the site, so
// this file can never fall out of sync when a service or post is added.
export const dynamic = "force-static";

export function GET() {
  const services = SERVICES.map(
    (s) => `- [${s.title}](/services/${s.slug})`
  ).join("\n");

  const articles = getAllPosts()
    .map((p) => `- [${p.title}](/blog/${p.slug}): ${p.description}`)
    .join("\n");

  const body = `# Guardion

> Guardion is an Australian specialist protection and investigations firm. We provide close protection and lawful private investigations for high-net-worth individuals, executives, family offices and organisations. Licensed across QLD, NSW, ACT, VIC and SA; coordinating internationally through vetted local partners.

Positioning: Protection & Intelligence — end to end.

## Key pages
- [Home](/): Overview of Guardion and the combined protection + intelligence model.
- [Services](/services): All service capabilities.
${services}
- [Global Reach](/global-reach): How international engagements are coordinated.
- [About](/about): James McKelliff and firm philosophy.
- [Our Work](/our-work): Anonymised case studies.
- [Blog](/blog): Field notes on protection and investigations.
- [Contact](/contact): Confidential consultation. Phone ${SITE.phone} (24hr). Email ${SITE.email}.

## Articles
${articles}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
