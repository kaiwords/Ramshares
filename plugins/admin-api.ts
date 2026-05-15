import type { Plugin, Connect } from "vite";
import type { IncomingMessage, ServerResponse } from "node:http";
import fs from "node:fs";
import path from "node:path";
import fm from "front-matter";

const VALID_CATEGORIES = [
  "finance",
  "spiritual",
  "tech",
  "business",
  "books",
  "lifestyle",
] as const;

type CategorySlug = (typeof VALID_CATEGORIES)[number];

type AdminPost = {
  slug: string;
  title: string;
  date: string;
  category: CategorySlug;
  excerpt: string;
  body: string;
  draft: boolean;
};

type Frontmatter = {
  title?: string;
  date?: string;
  category?: string;
  excerpt?: string;
  draft?: boolean;
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

function escapeYaml(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function serialize(post: AdminPost): string {
  const fmHeader = [
    "---",
    `title: "${escapeYaml(post.title)}"`,
    `date: "${post.date}"`,
    `category: "${post.category}"`,
    `excerpt: "${escapeYaml(post.excerpt)}"`,
    `draft: ${post.draft ? "true" : "false"}`,
    "---",
    "",
  ].join("\n");
  const body = post.body.endsWith("\n") ? post.body : post.body + "\n";
  return fmHeader + "\n" + body;
}

function readPost(slug: string): AdminPost {
  const fp = path.join(POSTS_DIR, `${slug}.md`);
  const raw = fs.readFileSync(fp, "utf8");
  const parsed = fm<Frontmatter>(raw);
  const data = parsed.attributes;
  const category = (data.category ?? "finance") as CategorySlug;
  return {
    slug,
    title: data.title ?? slug,
    date: data.date
      ? new Date(data.date).toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    category,
    excerpt: data.excerpt ?? "",
    draft: Boolean(data.draft),
    body: parsed.body.replace(/^\n+/, ""),
  };
}

function listPosts(): Array<Omit<AdminPost, "body">> {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { body, ...rest } = readPost(f.replace(/\.md$/, ""));
      return rest;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

function postExists(slug: string): boolean {
  return fs.existsSync(path.join(POSTS_DIR, `${slug}.md`));
}

function writePost(post: AdminPost): void {
  fs.mkdirSync(POSTS_DIR, { recursive: true });
  fs.writeFileSync(path.join(POSTS_DIR, `${post.slug}.md`), serialize(post), "utf8");
}

function deletePost(slug: string): void {
  const fp = path.join(POSTS_DIR, `${slug}.md`);
  if (fs.existsSync(fp)) fs.unlinkSync(fp);
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

function send(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

function validatePost(input: any, slugOverride?: string): AdminPost {
  if (!input || typeof input !== "object") throw new Error("Invalid body.");
  const title = String(input.title ?? "").trim();
  const date = String(input.date ?? "").trim();
  const category = String(input.category ?? "").trim();
  const excerpt = String(input.excerpt ?? "").trim();
  const body = String(input.body ?? "");
  const draft = Boolean(input.draft);

  if (!title) throw new Error("Title is required.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Date must be YYYY-MM-DD.");
  if (!VALID_CATEGORIES.includes(category as CategorySlug)) {
    throw new Error(
      `Category must be one of: ${VALID_CATEGORIES.join(", ")}`
    );
  }
  const slug = slugOverride ?? slugify(title);
  if (!slug) throw new Error("Could not derive a slug from the title.");

  return {
    slug,
    title,
    date,
    category: category as CategorySlug,
    excerpt,
    body,
    draft,
  };
}

export function adminApiPlugin(): Plugin {
  return {
    name: "admin-api",
    apply: "serve",
    configureServer(server) {
      const handler: Connect.NextHandleFunction = async (req, res, next) => {
        const url = req.url ?? "";
        if (!url.startsWith("/api/admin/posts")) return next();

        const method = req.method ?? "GET";
        const rest = url.slice("/api/admin/posts".length);
        const slug = rest.startsWith("/") ? decodeURIComponent(rest.slice(1)) : "";

        try {
          if (method === "GET" && !slug) {
            return send(res, 200, listPosts());
          }
          if (method === "GET" && slug) {
            if (!postExists(slug)) return send(res, 404, { error: "Not found" });
            return send(res, 200, readPost(slug));
          }
          if (method === "POST" && !slug) {
            const raw = await readBody(req);
            const parsed = JSON.parse(raw);
            const post = validatePost(parsed);
            if (postExists(post.slug)) {
              return send(res, 409, {
                error: `A post with slug "${post.slug}" already exists.`,
              });
            }
            writePost(post);
            return send(res, 201, { slug: post.slug });
          }
          if (method === "PUT" && slug) {
            if (!postExists(slug)) return send(res, 404, { error: "Not found" });
            const raw = await readBody(req);
            const parsed = JSON.parse(raw);
            const post = validatePost(parsed, slug);
            writePost(post);
            return send(res, 200, { slug });
          }
          if (method === "DELETE" && slug) {
            deletePost(slug);
            return send(res, 200, { ok: true });
          }
          send(res, 405, { error: `Method ${method} not allowed` });
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          send(res, 400, { error: message });
        }
      };

      server.middlewares.use(handler);
    },
  };
}
