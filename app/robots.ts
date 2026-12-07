import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * robots.txt — Google, Bing aur AI crawlers (GPTBot, ClaudeBot, PerplexityBot,
 * Google-Extended waghera) sab ko allow kiya gaya hai taa ke business AI answers mein bhi aaye.
 */
export default function robots(): MetadataRoute.Robots {
  const aiAndSearchBots = [
    "Googlebot",
    "Bingbot",
    "Google-Extended",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "anthropic-ai",
    "PerplexityBot",
    "Perplexity-User",
    "Applebot",
    "Applebot-Extended",
    "CCBot",
  ];
  return {
    rules: [
      ...aiAndSearchBots.map((ua) => ({ userAgent: ua, allow: "/" })),
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
