import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/support-desk"] },
    sitemap: "https://payserve.co.ke/sitemap.xml",
  };
}
