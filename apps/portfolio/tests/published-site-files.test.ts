import { beforeEach, describe, expect, it, vi } from "vitest";

const getPublishedPortfolio = vi.fn();
vi.mock("@/lib/published-portfolio", () => ({ getPublishedPortfolio }));

const { GET: sitemap } = await import("@/app/(published)/portfolios/[username]/sitemap.xml/route");
const { GET: robots } = await import("@/app/(published)/portfolios/[username]/robots.txt/route");

const call = (handler: typeof sitemap, username: string) =>
  handler(new Request("https://example.test/"), { params: Promise.resolve({ username }) });

const publication = (isPaid: boolean) => ({
  subdomain: "alice",
  updatedAt: "2026-12-01T00:00:00.000Z",
  isPaid,
  snapshot: { pages: [{ slug: "work" }, { slug: "a&b" }] },
});

describe("a published site's sitemap and robots (T-4)", () => {
  beforeEach(() => getPublishedPortfolio.mockReset());

  it("lists the home and, on a paid plan, the extra pages, escaped", async () => {
    getPublishedPortfolio.mockResolvedValue(publication(true));
    const xml = await (await call(sitemap, "alice")).text();

    expect(xml).toContain("<loc>https://alice.veriworkly.com</loc>");
    expect(xml).toContain("<loc>https://alice.veriworkly.com/work</loc>");
    expect(xml).toContain("<loc>https://alice.veriworkly.com/a&amp;b</loc>");
    expect(xml).toContain("<lastmod>2026-12-01T00:00:00.000Z</lastmod>");
  });

  it("lists only the home without a paid plan", async () => {
    getPublishedPortfolio.mockResolvedValue(publication(false));
    const xml = await (await call(sitemap, "alice")).text();

    expect(xml.match(/<url>/g)).toHaveLength(1);
  });

  it("is a 404 for a name with no published site", async () => {
    getPublishedPortfolio.mockResolvedValue(null);
    expect((await call(sitemap, "nobody")).status).toBe(404);
  });

  it("robots.txt allows everything and points at the site's own sitemap", async () => {
    const text = await (await call(robots, "Alice")).text();

    expect(text).toContain("Allow: /");
    expect(text).toContain("Sitemap: https://alice.veriworkly.com/sitemap.xml");
  });
});
