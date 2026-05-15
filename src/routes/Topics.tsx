import { Link } from "react-router-dom";
import { categories } from "@/lib/site.config";
import { getAllPosts } from "@/lib/posts";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

export function Topics() {
  useDocumentTitle("Topics");
  const allPosts = getAllPosts();
  const counts = Object.fromEntries(
    categories.map((c) => [
      c.slug,
      allPosts.filter((p) => p.category === c.slug).length,
    ])
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <header className="border-b border-ink-200/60 pb-8 mb-10">
        <p className="rule-with-dot text-[0.7rem] uppercase tracking-[0.28em] text-accent mb-5">
          Topics
        </p>
        <h2 className="font-serif text-5xl sm:text-6xl text-ink-800 leading-[0.95] tracking-tightest">
          Six threads<br />
          <span className="italic font-light text-ink-400">I keep pulling.</span>
        </h2>
      </header>

      <div className="divide-y divide-ink-200/60">
        {categories.map((c, i) => (
          <Link
            key={c.slug}
            to={`/category/${c.slug}`}
            className="group grid sm:grid-cols-12 gap-6 py-8 items-baseline transition-colors"
          >
            <div className="sm:col-span-2">
              <span
                className="text-[0.7rem] uppercase tracking-[0.22em] tabular"
                style={{ color: c.color }}
              >
                №&nbsp;{String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="sm:col-span-7">
              <div
                className="font-serif text-3xl sm:text-4xl tracking-tightest leading-[1.05] group-hover:translate-x-1 transition-transform"
                style={{ color: c.color }}
              >
                {c.name}
              </div>
              <p className="mt-3 text-ink-500 leading-relaxed max-w-md">
                {c.blurb}
              </p>
            </div>
            <div className="sm:col-span-3 sm:text-right">
              <span className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-400 tabular">
                {String(counts[c.slug]).padStart(2, "0")}{" "}
                {counts[c.slug] === 1 ? "post" : "posts"}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
