import { siteConfig } from "@/config/site";
import { withEngineSizes } from "@/components/engine-size";
import { pageMarkdown, readOpenApiSpec } from "@/lib/llms";
import { source, apiSource, engineSource } from "@/lib/source";

// Served at `<page>.md` through the rewrite in next.config.ts. Built once, like the pages.
export const dynamic = "force-static";
export const dynamicParams = false;

const trees = { docs: source, "ats-engine": engineSource, "api-reference": apiSource };

function pages() {
  return Object.values(trees)
    .flatMap((tree) => tree.getPages())
    .filter((page) => !page.data.noindex);
}

export function generateStaticParams() {
  return pages().map((page) => ({ path: page.url.split("/").filter(Boolean) }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const url = `/${(await params).path.join("/")}`;
  const page = pages().find((candidate) => candidate.url === url);

  if (!page) return new Response("Not found", { status: 404 });

  const transform = url.startsWith("/ats-engine") ? withEngineSizes : undefined;
  const body = await pageMarkdown(page, siteConfig.url, readOpenApiSpec(), transform);

  return new Response(`${body}\n`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // The HTML page is the one to index; this is its plain-text copy.
      Link: `<${siteConfig.url}${url}>; rel="canonical"`,
    },
  });
}
