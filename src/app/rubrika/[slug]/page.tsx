import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleRow from "@/components/ArticleRow";
import { sections } from "@/lib/content";
import { getPublicContent } from "@/lib/wordpress";

export function generateStaticParams() { return sections.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const section = sections.find((item) => item.slug === slug); return { title: section?.name ?? "Rubrikë", description: section?.description, alternates: { canonical: `/rubrika/${slug}` } }; }
export default async function SectionPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const { articles, source } = await getPublicContent(); const section = sections.find((item) => item.slug === slug); if (!section) notFound(); const entries = articles.filter((item) => item.categorySlug === section.slug); return <>{source === "sample" && <div className="prototype-banner">Arkivi përfshin shkrime ilustruese për pamjen prove</div>}<section className="archive-hero shell"><span className="small-label">Rubrikë / Marginalia</span><h1>{section.name}<span>.</span></h1><p>{section.description}</p></section><section className="archive-list shell"><div className="section-topline"><span>{entries.length} {entries.length === 1 ? "shkrim" : "shkrime"}</span><span>Nga arkivi ynë</span></div><div className="article-list">{entries.length ? entries.map((article, index) => <ArticleRow key={article.slug} article={article} index={index}/>) : <p className="archive-empty">{source === "error" ? "Arkivi nuk mund të ngarkohet tani." : "Ende nuk ka shkrime në këtë rubrikë."}</p>}</div></section></>; }
