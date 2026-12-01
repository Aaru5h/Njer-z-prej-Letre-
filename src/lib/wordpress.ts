import { articles as sampleArticles, authors as sampleAuthors, sections, type Article, type Author } from "./content";

type Rendered = { rendered: string };
type WpPost = { slug: string; title: Rendered; excerpt: Rendered; content: Rendered; date: string; categories: number[]; tags: number[]; author: number; status: string };
type WpTerm = { id: number; slug: string; name: string };
type WpUser = { id: number; slug: string; name: string; description: string };

const endpoint = process.env.WORDPRESS_API_URL?.replace(/\/$/, "");
export const isCmsConfigured = Boolean(endpoint);
const apiPath = (path: string) => endpoint?.startsWith("https://public-api.wordpress.com/wp/v2/sites/") ? path.replace(/^\/wp\/v2/, "") : path;

function plain(value = "") {
  return value.replace(/<\/?[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#039;|&#8217;/g, "'").replace(/\s+/g, " ").trim();
}

async function get<T>(path: string): Promise<T> {
  if (!endpoint) throw new Error("CMS not configured");
  const response = await fetch(`${endpoint}${apiPath(path)}`, { next: { revalidate: 60 } });
  if (!response.ok) throw new Error(`WordPress API returned ${response.status}`);
  return response.json() as Promise<T>;
}

async function getPosts(): Promise<WpPost[]> {
  if (!endpoint) throw new Error("CMS not configured");
  const path = (page: number) => `/wp/v2/posts?status=publish&per_page=100&page=${page}&_fields=slug,title,excerpt,content,date,categories,tags,author,status`;
  const first = await fetch(`${endpoint}${apiPath(path(1))}`, { next: { revalidate: 60 } });
  if (!first.ok) throw new Error(`WordPress posts returned ${first.status}`);
  const totalPages = Math.min(20, Number(first.headers.get("X-WP-TotalPages") || 1));
  const posts = await first.json() as WpPost[];
  for (let page = 2; page <= totalPages; page++) posts.push(...await get<WpPost[]>(path(page)));
  return posts;
}

export async function getPublicContent(): Promise<{ articles: Article[]; authors: Author[]; source: "cms" | "sample" | "error" }> {
  if (!endpoint) return { articles: sampleArticles, authors: sampleAuthors, source: "sample" };
  try {
    const posts = await getPosts();
    const [categoryResult, tagResult, userResult] = await Promise.allSettled([
      get<WpTerm[]>("/wp/v2/categories?per_page=100&_fields=id,slug,name"),
      get<WpTerm[]>("/wp/v2/tags?per_page=100&_fields=id,slug,name"),
      get<WpUser[]>("/wp/v2/users?per_page=100&_fields=id,slug,name,description"),
    ]);
    const categories = categoryResult.status === "fulfilled" ? categoryResult.value : [];
    const tags = tagResult.status === "fulfilled" ? tagResult.value : [];
    const users = userResult.status === "fulfilled" ? userResult.value : [];
    const cmsAuthors: Author[] = users.map((user) => ({ slug: user.slug, name: plain(user.name), bio: plain(user.description) || "Biografia do të shtohet së shpejti.", place: "Autor" }));
    const mapped = posts.filter((post) => post.status === "publish").map((post, index): Article => {
      const category = categories.find((term) => post.categories.includes(term.id));
      const section = sections.find((item) => item.slug === category?.slug) ?? sections[0];
      const author = users.find((user) => user.id === post.author);
      const body = post.content.rendered;
      const words = plain(body).split(/\s+/).filter(Boolean).length;
      return {
        slug: post.slug, title: plain(post.title.rendered), dek: plain(post.excerpt.rendered),
        excerpt: plain(post.excerpt.rendered), category: section.name, categorySlug: section.slug,
        author: plain(author?.name) || "Njerëz prej Letre", authorSlug: author?.slug || "njerez-prej-letre",
        date: new Intl.DateTimeFormat("sq-AL", { day: "numeric", month: "long", year: "numeric" }).format(new Date(post.date)),
        read: `${Math.max(1, Math.ceil(words / 220))} min lexim`, number: String(index + 1).padStart(2, "0"), tone: "rose",
        tags: tags.filter((tag) => post.tags.includes(tag.id)).map((tag) => plain(tag.name)), paragraphs: [], html: body,
        illustrative: false,
      };
    });
    return { articles: mapped, authors: cmsAuthors, source: "cms" };
  } catch (error) {
    console.error("Public CMS content unavailable", error);
    return { articles: [], authors: [], source: "error" };
  }
}
