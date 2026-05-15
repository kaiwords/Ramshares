import { CategorySlug } from "./site.config";

export type AdminPostMeta = {
  slug: string;
  title: string;
  date: string;
  category: CategorySlug;
  excerpt: string;
  draft: boolean;
};

export type AdminPost = AdminPostMeta & {
  body: string;
};

const API = "/api/admin/posts";

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let msg = `${res.status} ${res.statusText}`;
    try {
      const body = await res.json();
      if (body?.error) msg = body.error;
    } catch {
      // ignore parse errors
    }
    throw new Error(msg);
  }
  return res.json() as Promise<T>;
}

export function adminAvailable(): boolean {
  return import.meta.env.DEV;
}

export async function listPosts(): Promise<AdminPostMeta[]> {
  return handle(await fetch(API));
}

export async function getPost(slug: string): Promise<AdminPost> {
  return handle(await fetch(`${API}/${encodeURIComponent(slug)}`));
}

export async function createPost(post: AdminPost): Promise<{ slug: string }> {
  return handle(
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    })
  );
}

export async function updatePost(
  slug: string,
  post: AdminPost
): Promise<{ slug: string }> {
  return handle(
    await fetch(`${API}/${encodeURIComponent(slug)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    })
  );
}

export async function deletePost(slug: string): Promise<{ ok: true }> {
  return handle(
    await fetch(`${API}/${encodeURIComponent(slug)}`, { method: "DELETE" })
  );
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}
