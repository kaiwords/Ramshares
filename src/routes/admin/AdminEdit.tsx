import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AdminPost, getPost } from "@/lib/admin-client";
import { PostForm } from "@/components/PostForm";

export function AdminEdit() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<AdminPost | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    setPost(null);
    setError(null);
    getPost(slug)
      .then(setPost)
      .catch((err) => setError(err instanceof Error ? err.message : String(err)));
  }, [slug]);

  if (error) {
    return (
      <div className="border border-accent/40 bg-accent/5 text-accent px-4 py-3 text-sm">
        {error}
      </div>
    );
  }
  if (!post) {
    return <p className="text-ink-400 text-sm">Loading…</p>;
  }
  return <PostForm mode="edit" initial={post} />;
}
