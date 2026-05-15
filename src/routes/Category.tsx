import { Link, useParams } from "react-router-dom";
import { getPostsByCategory } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import {
  CategorySlug,
  categories,
  categoryMap,
} from "@/lib/site.config";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { NotFound } from "./NotFound";

export function Category() {
  const { slug } = useParams<{ slug: string }>();
  const cat = slug ? categoryMap[slug as CategorySlug] : undefined;
  useDocumentTitle(cat?.name);

  if (!cat) return <NotFound />;

  const posts = getPostsByCategory(cat.slug);
  const index = categories.findIndex((c) => c.slug === cat.slug) + 1;

  return (
    <div>
      <div
        className="border-b border-ink-200/60"
        style={{
          background: `linear-gradient(180deg, ${cat.tint} 0%, transparent 85%)`,
        }}
      >
        <div className="max-w-5xl mx-auto px-6 py-20 grid sm:grid-cols-12 gap-6 items-end">
          <div className="sm:col-span-2">
            <Link
              to="/topics"
              className="text-[0.7rem] uppercase tracking-[0.22em] hover:opacity-70"
              style={{ color: cat.color }}
            >
              ← Topics
            </Link>
            <p
              className="mt-4 text-[0.7rem] uppercase tracking-[0.22em] tabular"
              style={{ color: cat.color }}
            >
              №&nbsp;{String(index).padStart(2, "0")}
            </p>
          </div>
          <div className="sm:col-span-8">
            <h2
              className="font-serif text-6xl sm:text-7xl tracking-tightest leading-[0.92]"
              style={{ color: cat.color }}
            >
              {cat.name}
            </h2>
            <p className="text-ink-600 mt-5 text-lg max-w-xl leading-relaxed">
              {cat.blurb}
            </p>
          </div>
          <div className="sm:col-span-2 sm:text-right">
            <span
              className="text-[0.7rem] uppercase tracking-[0.22em] tabular"
              style={{ color: cat.color }}
            >
              {String(posts.length).padStart(2, "0")}{" "}
              {posts.length === 1 ? "post" : "posts"}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {posts.length === 0 ? (
          <p className="py-12 text-ink-500">
            Nothing here yet. Check back soon.
          </p>
        ) : (
          <div className="divide-y divide-ink-200/60">
            {posts.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i + 1} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
