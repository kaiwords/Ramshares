import { Link } from "react-router-dom";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import { categories, site } from "@/lib/site.config";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

export function Home() {
  useDocumentTitle();
  const posts = getAllPosts();
  const featured = posts[0];
  const recent = posts.slice(1, 6);

  return (
    <div className="max-w-5xl mx-auto px-6">
      <section className="pt-20 sm:pt-28 pb-16 grid sm:grid-cols-12 gap-8 items-end">
        <div className="sm:col-span-8">
          <p className="rule-with-dot text-[0.7rem] uppercase tracking-[0.28em] text-accent mb-8">
            A personal notebook
          </p>
          <h2 className="font-serif text-[3.2rem] sm:text-[5rem] leading-[0.95] tracking-tightest text-ink-800">
            Notes on money,<br />
            <span className="italic font-light text-accent">meaning</span>, and the<br />
            things I'm building.
          </h2>
        </div>
        <div className="sm:col-span-4 sm:pb-2">
          <p className="text-ink-500 leading-relaxed text-[1.05rem] max-w-sm border-l-2 border-accent/30 pl-4">
            {site.description}
          </p>
          <p className="mt-5 text-[0.7rem] uppercase tracking-[0.22em] text-ink-400">
            By {site.author}
          </p>
        </div>
      </section>

      {featured && (
        <section className="border-y border-ink-200/60 py-10 mb-16">
          <div className="grid sm:grid-cols-12 gap-8 items-start">
            <div className="sm:col-span-3">
              <p className="text-[0.7rem] uppercase tracking-[0.22em] text-accent">
                Most recent
              </p>
              <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-ink-400 tabular">
                №&nbsp;{String(posts.length).padStart(2, "0")}
              </p>
            </div>
            <div className="sm:col-span-9">
              <Link to={`/post/${featured.slug}`} className="group block">
                <h3 className="font-serif text-3xl sm:text-4xl leading-[1.1] tracking-tightest text-ink-800 group-hover:text-accent transition-colors">
                  {featured.title}
                </h3>
                <p className="mt-3 text-ink-500 leading-relaxed max-w-2xl">
                  {featured.excerpt}
                </p>
                <p className="mt-4 text-[0.7rem] uppercase tracking-[0.22em] text-ink-400">
                  Continue reading →
                </p>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="pb-20">
        <div className="flex items-baseline justify-between mb-8 border-b border-ink-200/60 pb-3">
          <h3 className="rule-with-dot text-[0.7rem] uppercase tracking-[0.28em] text-ink-500">
            More from the archive
          </h3>
          <Link
            to="/blog"
            className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-500 hover:text-accent transition-colors"
          >
            See all →
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="py-6 text-ink-500">
            No posts yet. Add a markdown file to{" "}
            <code className="px-1.5 py-0.5 bg-ink-100 rounded text-sm">
              content/posts/
            </code>{" "}
            to publish.
          </p>
        ) : (
          <div className="divide-y divide-ink-200/60">
            {recent.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i + 2} />
            ))}
          </div>
        )}
      </section>

      <section className="pb-24">
        <div className="border-b border-ink-200/60 pb-3 mb-8 flex items-baseline justify-between">
          <h3 className="rule-with-dot text-[0.7rem] uppercase tracking-[0.28em] text-ink-500">
            Browse by topic
          </h3>
          <Link
            to="/topics"
            className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-500 hover:text-accent transition-colors"
          >
            All topics →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-200/60 border border-ink-200/60">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              to={`/category/${c.slug}`}
              className="group bg-paper hover:bg-paper-warm p-6 transition-colors"
            >
              <div className="flex items-baseline justify-between">
                <span
                  className="text-[0.7rem] uppercase tracking-[0.22em] tabular"
                  style={{ color: c.color }}
                >
                  №&nbsp;{String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: c.color }}
                />
              </div>
              <div
                className="font-serif text-2xl mt-3 tracking-tightest"
                style={{ color: c.color }}
              >
                {c.name}
              </div>
              <p className="mt-2 text-sm text-ink-500 leading-relaxed">
                {c.blurb}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
