import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

export function Blog() {
  useDocumentTitle("Archive");
  const posts = getAllPosts();

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <header className="border-b border-ink-200/60 pb-8 mb-4">
        <p className="rule-with-dot text-[0.7rem] uppercase tracking-[0.28em] text-accent mb-5">
          Archive
        </p>
        <h2 className="font-serif text-5xl sm:text-6xl text-ink-800 leading-[0.95] tracking-tightest">
          Everything,<br />
          <span className="italic font-light text-ink-400">in order.</span>
        </h2>
        <p className="mt-5 text-[0.7rem] uppercase tracking-[0.22em] text-ink-400 tabular">
          {String(posts.length).padStart(2, "0")} {posts.length === 1 ? "post" : "posts"}
        </p>
      </header>
      {posts.length === 0 ? (
        <p className="py-12 text-ink-500">No posts yet.</p>
      ) : (
        <div className="divide-y divide-ink-200/60">
          {posts.map((p, i) => (
            <PostCard key={p.slug} post={p} index={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
