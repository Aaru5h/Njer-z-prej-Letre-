import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const ready = process.env.ENABLE_INDEXING === "true" && Boolean(process.env.WORDPRESS_API_URL);
  return { rules: [{ userAgent: "*", allow: ready ? "/" : undefined, disallow: ready ? ["/admin", "/api/"] : "/" }], sitemap: "https://njerezprejletre.com/sitemap.xml" };
}
