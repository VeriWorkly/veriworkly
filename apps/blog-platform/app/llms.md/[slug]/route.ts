import { blog } from "@/lib/source";
import { siteConfig } from "@/config/site";
import { postArticle } from "@/lib/llms";

// Served at `/<slug>.md` through the rewrite in next.config.ts. Built once, like the posts.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return blog.getPages().map((page) => ({ slug: page.slugs[0] }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const post = blog.getPage([(await params).slug]);

  if (!post) return new Response("Not found", { status: 404 });

  return new Response(await postArticle(post, "#"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // The HTML post is the one to index; this is its plain-text copy.
      Link: `<${siteConfig.url}${post.url}>; rel="canonical"`,
    },
  });
}
