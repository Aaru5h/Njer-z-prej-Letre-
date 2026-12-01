import type { MetadataRoute } from "next";
import { sections } from "@/lib/content";
import { getPublicContent } from "@/lib/wordpress";
export const revalidate = 60;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (process.env.ENABLE_INDEXING !== "true" || !process.env.WORDPRESS_API_URL) return [];
  const { articles, authors, source } = await getPublicContent();
  if (source !== "cms") return [];
  const base = "https://njerezprejletre.com";
  return ["", "/rreth-nesh", "/dergo", "/kontakt", "/kerko", "/privatesia", "/te-drejtat", "/kushtet-e-dergimit", ...sections.map((section) => `/rubrika/${section.slug}`), ...articles.map((article) => `/shkrime/${article.slug}`), ...authors.map((author) => `/autoret/${author.slug}`)].map((path) => ({ url: `${base}${path}` }));
}
