import { Link, useParams } from "react-router-dom";
import { getPost } from "@/lib/posts";
import { categoryMap } from "@/lib/site.config";
import { formatDate } from "@/lib/format";
import { CategoryPill } from "@/components/CategoryPill";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { NotFound } from "./NotFound";

export function Post() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPost(slug) : null;
  useDocumentTitle(post?.title);

  if (!post) return <NotFound />;
  const cat = categoryMap[post.category];

  return (
    <article>
      <div
        className="border-b border-ink-200/60"
        style={{
          background: `linear-gradient(180deg, ${cat.tint} 0%, transparent 90%)`,
        }}
      >
        <div className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
          <CategoryPill category={cat} size="md" />
          <h1 className="mt-6 font-serif text-4xl sm:text-[3.4rem] text-ink-800 leading-[1.05] tracking-tightest">
            {post.title}
          </h1>
          <p className="mt-6 text-[0.7rem] uppercase tracking-[0.22em] text-ink-400 tabular">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="mx-3 opacity-40">·</span>
            {post.readingMinutes} min read
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-14">
        <div
          className="post-body prose prose-stone prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

        <footer className="mt-20 pt-8 border-t border-ink-200/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[0.78rem] uppercase tracking-[0.18em]">
          <Link to="/blog" className="text-ink-500 hover:text-accent transition-colors">
            ← All posts
          </Link>
          <Link
            to={`/category/${cat.slug}`}
            className="hover:opacity-70 transition-opacity"
            style={{ color: cat.color }}
          >
            More in {cat.name} →
          </Link>
        </footer>
      </div>
    </article>
  );
}
