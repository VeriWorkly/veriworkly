import { portfolioPublicUrl } from "@/config/site";
import { getPublishedPortfolio } from "@/lib/published-portfolio";

type Params = { params: Promise<{ username: string }> };

// Per request, never at build time (the build would call the API for a placeholder name). The
// fetch inside getPublishedPortfolio carries its own cache window.
export const dynamic = "force-dynamic";

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * A published site's own sitemap (T-4): its home, plus its extra pages when the owner's plan
 * includes them (the same rule the page route uses). An unpublished name is a 404.
 */
export async function GET(_request: Request, { params }: Params) {
  const { username } = await params;
  const publication = await getPublishedPortfolio(username);

  if (!publication) return new Response("Not found", { status: 404 });

  const home = portfolioPublicUrl(publication.subdomain);
  const pages = publication.isPaid ? (publication.snapshot.pages ?? []) : [];
  const updated = new Date(publication.updatedAt);
  const lastmod = Number.isNaN(updated.getTime())
    ? ""
    : `<lastmod>${updated.toISOString()}</lastmod>`;

  const urls = [home, ...pages.map((page) => `${home}/${page.slug}`)]
    .map((url) => `<url><loc>${escapeXml(url)}</loc>${lastmod}</url>`)
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
