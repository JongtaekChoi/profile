import matter from "gray-matter";

export type PostMeta = {
  title: string;
  date: string; // ISO-ish (YYYY-MM-DD) recommended
  description?: string;
  tags?: string[];
  category?: string;
  series?: string;
  cover?: string;
  coverAlt?: string;
  coverCaption?: string;
  featured?: boolean;
};

export type Post = {
  slug: string;
  meta: PostMeta;
  content: string;
};

function slugFromPath(path: string) {
  const filename = path.split("/").pop() ?? path;
  return filename.replace(/\.md$/i, "");
}

function normalizeMeta(data: Record<string, unknown>, fallbackSlug: string): PostMeta {
  const title = (data.title as string) || fallbackSlug;
  const date = (data.date as string) || new Date().toISOString().slice(0, 10);

  const tagsRaw = data.tags;
  const tags = Array.isArray(tagsRaw)
    ? (tagsRaw.filter((t) => typeof t === "string") as string[])
    : typeof tagsRaw === "string"
      ? tagsRaw
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : undefined;

  const description = typeof data.description === "string" ? data.description : undefined;

  const optionalText = (key: string) =>
    typeof data[key] === "string" ? data[key] as string : undefined;

  return {
    title, date, description, tags,
    category: optionalText("category"),
    series: optionalText("series"),
    cover: optionalText("cover"),
    coverAlt: optionalText("coverAlt"),
    coverCaption: optionalText("coverCaption"),
    featured: data.featured === true,
  };
}

// Eager Markdown loading lets the same components render complete HTML at build time
// and hydrate without requesting content from a server.
const postModules = import.meta.glob<string>("../posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const posts = Object.entries(postModules).map(([path, raw]) => {
  const slug = slugFromPath(path);
  const parsed = matter(raw);
  return {
    slug,
    meta: normalizeMeta(parsed.data as Record<string, unknown>, slug),
    content: parsed.content,
  } satisfies Post;
}).sort((a, b) => b.meta.date.localeCompare(a.meta.date) || b.slug.localeCompare(a.slug));

export function getAllPosts(): Post[] {
  return posts;
}

export function getPostBySlug(slug: string): Post | null {
  return posts.find(post => post.slug === slug) ?? null;
}

export const postCategory = (post: Post) => post.meta.category ?? "기타";

export function coverUrl(cover: string) {
  return import.meta.env.BASE_URL + cover.replace(/^\/+/, "");
}

export const formatPostDate = (date: string) => date.replace(/-/g, ".");
