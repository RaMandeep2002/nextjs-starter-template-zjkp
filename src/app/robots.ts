import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";

// Built once at build time; required for the static build (output: "export")
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      /* Crawlers that fetch many pages and bring no visitors. On Slate every
         page they open runs the server function, which is billed, so they
         are asked to stay away. Search engines (Google, Bing) stay allowed.
         This only stops bots that obey robots.txt. */
      {
        userAgent: [
          "GPTBot",
          "CCBot",
          "Bytespider",
          "ClaudeBot",
          "anthropic-ai",
          "Google-Extended",
          "PerplexityBot",
          "Amazonbot",
          "meta-externalagent",
          "Applebot-Extended",
          "cohere-ai",
          "Diffbot",
          "AhrefsBot",
          "SemrushBot",
          "MJ12bot",
          "DotBot",
          "PetalBot",
          "DataForSeoBot",
        ],
        disallow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

