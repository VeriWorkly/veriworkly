import type { MetadataRoute } from "next";

import { robotsRules } from "@veriworkly/ui/robots";

import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: robotsRules(["/api/"]),
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
