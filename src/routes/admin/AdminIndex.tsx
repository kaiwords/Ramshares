import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AdminPostMeta, listPosts } from "@/lib/admin-client";
import { categoryMap } from "@/lib/site.config";
import { formatDate } from "@/lib/format";

export function AdminIndex() {
  const [posts, setPosts] = useState<AdminPostMeta[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listPosts()
      .then(setPosts)
      .catch((err) => setError(err instanceof Error ? err.message : String(err)));
  }, []);

  if (error) {
    return (
      <div className="border border-accent/40 bg-accent/5 text-accent px-4 py-3 text-sm">
        {error}
      </div>
    );
  }
  if (posts === null) {
    return <p className="text-ink-400 text-sm">Loading…</p>;
  }

  const drafts = posts.filter((p) => p.draft).length;
  const live = posts.length - drafts;

  return (
    <div>
      <div className="flex items-baseline gap-6 mb-8 text-[0.7rem] uppercase tracking-[0.22em] text-ink-400 tabular">
        <span>{String(posts.length).padStart(2, "0")} total</span>
        <span className="opacity-40">·</span>
        <span>{String(live).padStart(2, "0")} live</span>
        <span className="opacity-40">·</span>
        <span>{String(drafts).padStart(2, "0")} drafts</span>
      </div>

      {posts.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-ink-500 mb-6">No posts yet.</p>
          <Link
            to="/admin/new"
            className="inline-block text-[0.7rem] uppercase tracking-[0.22em] text-accent hover:text-accent-dark"
          >
            Write your first post →
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-ink-200/60">
          {posts.map((p, i) => {
            const cat = categoryMap[p.category];
            return (
              <Link
                key={p.slug}
                to={`/admin/${p.slug}`}
                className="group grid sm:grid-cols-12 gap-4 py-5 items-baseline"
              >
                <div className="sm:col-span-1 text-[0.7rem] uppercase tracking-[0.22em] text-ink-400 tabular">
                  №&nbsp;{String(i + 1).padStart(2, "0")}
                </div>
                <div className="sm:col-span-6">
                  <h3 className="font-serif text-xl tracking-tightest text-ink-800 group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-[0.7rem] text-ink-400 mt-1 font-mono">
                    {p.slug}.md
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <span
                    className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em]"
                    style={{ color: cat.color }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    {cat.name}
                  </span>
                </div>
                <div className="sm:col-span-2 text-[0.7rem] uppercase tracking-[0.22em] text-ink-400 tabular">
                  {formatDate(p.date)}
                </div>
                <div className="sm:col-span-1 sm:text-right">
                  {p.draft ? (
                    <span className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-400">
                      Draft
                    </span>
                  ) : (
                    <span className="text-[0.7rem] uppercase tracking-[0.22em] text-accent">
                      Live
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
