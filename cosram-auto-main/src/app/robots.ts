import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/rate-fara-avans"],
    },
    sitemap: "https://www.cosram.ro/sitemap.xml",
  };
}
