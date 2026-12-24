import { portfolioPublicUrl } from "@/config/site";

type Params = { params: Promise<{ username: string }> };

/** A published site's own robots.txt (T-4): everything is public; its sitemap is on its own host. */
export async function GET(_request: Request, { params }: Params) {
  const { username } = await params;
  const host = portfolioPublicUrl(username.toLowerCase());

  return new Response(`User-Agent: *\nAllow: /\n\nSitemap: ${host}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
