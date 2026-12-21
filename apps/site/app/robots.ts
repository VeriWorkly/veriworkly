import type { MetadataRoute } from "next";

import { robotsRules } from "@veriworkly/ui/robots";

import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: robotsRules(),

    sitemap: [
      `${siteConfig.url}/sitemap.xml`,
      `${siteConfig.links.blog}/sitemap.xml`,
      `${siteConfig.links.docs}/sitemap.xml`,
      `${siteConfig.links.portfolio}/sitemap.xml`,
    ],
  };
}
