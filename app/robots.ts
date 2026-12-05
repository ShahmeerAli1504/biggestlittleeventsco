import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

// Search engines AND AI answer engines (ChatGPT, Perplexity, Claude, Gemini…) are
// explicitly welcome — being quotable by them is the point of AEO.
const aiCrawlers = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot-Extended", "Bingbot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: aiCrawlers, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: abs("/sitemap.xml"),
  };
}
