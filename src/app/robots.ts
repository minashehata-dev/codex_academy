import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://codexacademy.store";
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/courses", "/tracks"],
      disallow: ["/my-courses", "/login", "/signup"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
