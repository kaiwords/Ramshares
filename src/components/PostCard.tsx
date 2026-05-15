import { Link } from "react-router-dom";
import { PostMeta } from "@/lib/posts";
import { categoryMap } from "@/lib/site.config";
import { formatDate } from "@/lib/format";

export function PostCard({
  post,
  index,
}: {
  post: PostMeta;
  index?: number;
}) {
  const cat = categoryMap[post.category];
  return (
    <article className="group py-7">
      <div className="grid sm:grid-cols-12 gap-6 items-start">
        <div className="sm:col-span-3 flex flex-col gap-2">
          {typeof index === "number" && (
            <span className="text-[0.7rem] uppercase tracking-[0.22em] text-ink-400 tabular">
              №&nbsp;{String(index).padStart(2, "0")}
            </span>
          )}
          <Link
            to={`/category/${cat.slug}`}
            className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] hover:opacity-70 transition-opacity"
            style={{ color: cat.color }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: cat.color }}
            />
            {cat.name}
          </Link>
          <time
            dateTime={post.date}
            className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-400 tabular"
          >
            {formatDate(post.date)}
          </time>
        </div>
        <div className="sm:col-span-9">
          <h3 className="font-serif text-2xl sm:text-[1.7rem] leading-[1.15] tracking-tightest text-ink-800">
            <Link
              to={`/post/${post.slug}`}
              className="bg-left-bottom bg-gradient-to-r from-accent to-accent bg-[length:0%_1px] bg-no-repeat group-hover:bg-[length:100%_1px] transition-[background-size] duration-500 group-hover:text-accent"
            >
              {post.title}
            </Link>
          </h3>
          <p className="mt-3 text-ink-500 leading-relaxed">{post.excerpt}</p>
          <p className="mt-3 text-[0.7rem] uppercase tracking-[0.22em] text-ink-400">
            {post.readingMinutes} min read
          </p>
        </div>
      </div>
    </article>
  );
}
