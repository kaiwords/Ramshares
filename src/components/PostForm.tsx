import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categories, CategorySlug } from "@/lib/site.config";
import {
  AdminPost,
  createPost,
  updatePost,
  deletePost,
  slugify,
} from "@/lib/admin-client";

type Mode = "new" | "edit";

export function PostForm({
  mode,
  initial,
}: {
  mode: Mode;
  initial: AdminPost;
}) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(initial.title);
  const [date, setDate] = useState(initial.date);
  const [category, setCategory] = useState<CategorySlug>(initial.category);
  const [excerpt, setExcerpt] = useState(initial.excerpt);
  const [body, setBody] = useState(initial.body);
  const [draft, setDraft] = useState(initial.draft);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const previewSlug = mode === "edit" ? initial.slug : slugify(title);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setError("Date must be YYYY-MM-DD.");
      return;
    }
    const post: AdminPost = {
      slug: previewSlug,
      title: title.trim(),
      date,
      category,
      excerpt: excerpt.trim(),
      body,
      draft,
    };
    setBusy(true);
    try {
      if (mode === "new") {
        const { slug } = await createPost(post);
        navigate(`/admin/${slug}`);
      } else {
        await updatePost(initial.slug, post);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  async function onDelete() {
    if (!confirm(`Delete "${initial.title}"? This removes the markdown file.`))
      return;
    setBusy(true);
    setError(null);
    try {
      await deletePost(initial.slug);
      navigate("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setBusy(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-12 gap-10">
      <form onSubmit={onSubmit} className="lg:col-span-9 space-y-8">
        {error && (
          <div className="border border-accent/40 bg-accent/5 text-accent px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <div>
          <label className="block text-[0.7rem] uppercase tracking-[0.22em] text-ink-500 mb-2">
            Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="A short, decisive title"
            className="w-full bg-transparent border-b border-ink-200/80 focus:border-accent outline-none font-serif text-3xl tracking-tightest text-ink-800 py-2 placeholder:text-ink-300"
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div>
            <label className="block text-[0.7rem] uppercase tracking-[0.22em] text-ink-500 mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as CategorySlug)}
              className="w-full bg-paper-warm border border-ink-200/70 px-3 py-2 text-ink-700 focus:border-accent outline-none"
            >
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[0.7rem] uppercase tracking-[0.22em] text-ink-500 mb-2">
              Date
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-paper-warm border border-ink-200/70 px-3 py-2 text-ink-700 focus:border-accent outline-none tabular"
            />
          </div>

          <div className="flex items-end">
            <label className="inline-flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={draft}
                onChange={(e) => setDraft(e.target.checked)}
                className="w-4 h-4 accent-accent"
              />
              <span className="text-[0.78rem] uppercase tracking-[0.18em] text-ink-600">
                Save as draft
              </span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-[0.7rem] uppercase tracking-[0.22em] text-ink-500 mb-2">
            Excerpt
          </label>
          <input
            type="text"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="One-sentence summary that appears in lists and link previews."
            className="w-full bg-transparent border-b border-ink-200/80 focus:border-accent outline-none text-ink-700 py-2 placeholder:text-ink-300"
          />
        </div>

        <div>
          <label className="block text-[0.7rem] uppercase tracking-[0.22em] text-ink-500 mb-2">
            Body · Markdown
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={24}
            placeholder="Write your post in markdown. Headings, lists, links, **bold**, *italic*, blockquotes…"
            className="w-full bg-paper-warm border border-ink-200/70 px-4 py-3 text-ink-700 focus:border-accent outline-none font-mono text-[0.95rem] leading-relaxed resize-y"
            spellCheck
          />
        </div>

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={busy}
            className="bg-accent hover:bg-accent-dark disabled:opacity-50 text-paper px-5 py-2 text-[0.78rem] uppercase tracking-[0.18em] transition-colors"
          >
            {busy
              ? mode === "new"
                ? "Creating…"
                : "Saving…"
              : mode === "new"
              ? "Create post"
              : "Save changes"}
          </button>
          {mode === "edit" && (
            <Link
              to={`/post/${initial.slug}`}
              target="_blank"
              className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-500 hover:text-accent transition-colors"
            >
              Preview →
            </Link>
          )}
        </div>
      </form>

      <aside className="lg:col-span-3 lg:border-l lg:border-ink-200/60 lg:pl-8 space-y-6 text-sm text-ink-500 leading-relaxed">
        <div>
          <h3 className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-500 mb-2">
            Slug
          </h3>
          <p className="font-mono text-xs text-ink-600 break-all">
            {previewSlug ? `${previewSlug}.md` : "auto-generated from title"}
          </p>
          {mode === "edit" && (
            <p className="mt-2 text-[0.7rem] text-ink-400">
              The slug (URL) is fixed once a post is created.
            </p>
          )}
        </div>

        <div>
          <h3 className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-500 mb-2">
            Markdown tips
          </h3>
          <ul className="space-y-1.5 text-[0.85rem]">
            <li><code className="font-mono">## Heading</code></li>
            <li><code className="font-mono">**bold**</code> · <code className="font-mono">*italic*</code></li>
            <li><code className="font-mono">[label](url)</code></li>
            <li><code className="font-mono">&gt; quote</code></li>
            <li><code className="font-mono">- list item</code></li>
          </ul>
        </div>

        {mode === "edit" && (
          <div className="pt-4 border-t border-ink-200/60">
            <button
              type="button"
              onClick={onDelete}
              disabled={busy}
              className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-400 hover:text-accent disabled:opacity-50 transition-colors"
            >
              Delete this post
            </button>
            <p className="mt-2 text-[0.7rem] text-ink-400">
              Removes the markdown file from disk.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
