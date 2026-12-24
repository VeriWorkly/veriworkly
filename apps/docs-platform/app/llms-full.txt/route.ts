import { siteConfig } from "@/config/site";
import { withEngineSizes } from "@/components/engine-size";
import { pageMarkdown, readOpenApiSpec } from "@/lib/llms";
import { source, apiSource, engineSource, getPagesInOrder } from "@/lib/source";

export const dynamic = "force-static";

/** Every page of the three trees as Markdown, in sidebar order, for language models to read whole. */
export async function GET() {
  const spec = readOpenApiSpec();

  const sections = await Promise.all([
    ...getPagesInOrder(source).map((page) => pageMarkdown(page, siteConfig.url, spec)),
    ...getPagesInOrder(engineSource).map((page) =>
      pageMarkdown(page, siteConfig.url, spec, withEngineSizes),
    ),
    ...getPagesInOrder(apiSource).map((page) => pageMarkdown(page, siteConfig.url, spec)),
  ]);

  return new Response(sections.join("\n\n---\n\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
