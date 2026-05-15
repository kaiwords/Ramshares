import fm from "front-matter";
import { marked } from "marked";
import { CategorySlug, categoryMap } from "./site.config";

function estimateMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  category: CategorySlug;
  excerpt: string;
  cover?: string;
  draft: boolean;
  readingMinutes: number;
};

export type Post = PostMeta & {
  html: string;
  body: string;
};

type Frontmatter = {
  title?: string;
  date?: string;
  category?: string;
  excerpt?: string;
  cover?: string;
  draft?: boolean;
};

const files = import.meta.glob("/content/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

marked.setOptions({ gfm: true, breaks: false });

function slugFromPath(p: string): string {
  return p.replace(/^.*\/posts\//, "").replace(/\.md$/, "");
}

function parseEntry(filePath: string, raw: string): Post {
  const slug = slugFromPath(filePath);
  const parsed = fm<Frontmatter>(raw);
  const data = parsed.attributes;
  const body = parsed.body;

  const category = (data.category ?? "finance") as CategorySlug;
  if (!categoryMap[category]) {
    throw new Error(
      `Unknown category "${category}" in ${slug}.md. Add it to src/lib/site.config.ts or fix the frontmatter.`
    );
  }

  const rawHtml = marked.parse(body, { async: false }) as string;
  const html = decorateExternalLinks(rawHtml);

  const dateIso = data.date
    ? new Date(data.date).toISOString()
    : new Date().toISOString();

  return {
    slug,
    title: data.title ?? slug,
    date: dateIso,
    category,
    excerpt: data.excerpt ?? body.slice(0, 180).replace(/\n/g, " "),
    cover: data.cover,
    draft: Boolean(data.draft),
    readingMinutes: estimateMinutes(body),
    html,
    body,
  };
}

function decorateExternalLinks(html: string): string {
  return html.replace(
    /<a\s+([^>]*?)href="(https?:[^"]+)"([^>]*)>/g,
    (_m, pre, href, post) =>
      `<a ${pre}href="${href}"${post} target="_blank" rel="noopener noreferrer" data-external="true">`
  );
}

const ALL_POSTS: Post[] = Object.entries(files)
  .map(([path, raw]) => parseEntry(path, raw))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getAllPosts(includeDrafts = false): PostMeta[] {
  return ALL_POSTS.filter((p) => includeDrafts || !p.draft).map(toMeta);
}

export function getPostsByCategory(category: CategorySlug): PostMeta[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function getPost(slug: string): Post | null {
  return ALL_POSTS.find((p) => p.slug === slug) ?? null;
}

export function getAllSlugs(): string[] {
  return ALL_POSTS.map((p) => p.slug);
}

function toMeta(p: Post): PostMeta {
  const { html, body, ...meta } = p;
  return meta;
}
