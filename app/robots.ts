import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/.next/"],
    },
    sitemap: "https://medical-doctor-portfolio.example.com/sitemap.xml",
  };
}
