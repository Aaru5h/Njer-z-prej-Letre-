import type { Metadata } from "next";
import SearchPageClient from "./search";
import { getPublicContent } from "@/lib/wordpress";
export const metadata: Metadata = { title: "Kërko" };
export default async function SearchPage({ searchParams }: { searchParams?: Promise<{ fjala?: string }> }) { const [content, query] = await Promise.all([getPublicContent(), searchParams]); return <SearchPageClient initialQuery={query?.fjala ?? ""} articles={content.articles} source={content.source}/>; }
