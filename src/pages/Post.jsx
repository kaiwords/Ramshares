import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usePosts } from '../context/PostContext.jsx'
import { categoryLabel } from '../data/categories.js'
import { formatDate, readingTime, renderMarkdown } from '../lib/markdown.js'

const BOOKMARK_KEY = 'ramshares.bookmarks'

function readBookmarks() {
  try {
    return JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '[]')
  } catch {
    return []
  }
}

export default function Post() {
  const { slug } = useParams()
  const { getBySlug, publishedPosts, loading } = usePosts()
  const post = getBySlug(slug)
  const [bookmarks, setBookmarks] = useState(readBookmarks)

  useEffect(() => {
    if (post) document.title = `${post.title} · Ramshares`
    return () => {
      document.title = 'Ramshares'
    }
  }, [post])

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarks))
    } catch {}
  }, [bookmarks])

  const html = useMemo(() => (post ? renderMarkdown(post.content) : ''), [post])

  const related = useMemo(() => {
    if (!post) return []
    return publishedPosts
      .filter((p) => p.slug !== post.slug && p.category === post.category)
      .slice(0, 3)
  }, [post, publishedPosts])

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center text-ink-500 dark:text-ink-400">
        Loading…
      </div>
    )
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center">
        <h1 className="font-serif text-3xl text-ink-900 dark:text-ink-50">Post not found</h1>
        <p className="mt-3 text-ink-500 dark:text-ink-400">The post you're looking for doesn't exist or has been removed.</p>
        <Link to="/blog" className="btn-secondary mt-6 inline-flex">Back to the blog</Link>
      </div>
    )
  }

  const bookmarked = bookmarks.includes(post.slug)
  function toggleBookmark() {
    setBookmarks((prev) => (prev.includes(post.slug) ? prev.filter((s) => s !== post.slug) : [...prev, post.slug]))
  }

  return (
    <article>
      {post.image && (
        <div className="w-full aspect-[21/9] max-h-[480px] overflow-hidden bg-ink-100 dark:bg-ink-800">
          <img src={post.image} alt="" className="h-full w-full object-cover" />
        </div>
      )}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="mx-auto max-w-3xl px-4 sm:px-6 pt-10 md:pt-14"
      >
        <div className="flex items-center gap-3 text-xs">
          <Link to={`/blog?category=${post.category}`} className="font-medium uppercase tracking-wider text-accent hover:underline">
            {categoryLabel(post.category)}
          </Link>
          <span className="text-ink-400">·</span>
          <time className="text-ink-500 dark:text-ink-400">{formatDate(post.date)}</time>
          <span className="text-ink-400">·</span>
          <span className="text-ink-500 dark:text-ink-400">{readingTime(post.content)}</span>
        </div>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl font-semibold tracking-tight text-ink-900 dark:text-ink-50">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="mt-4 text-lg text-ink-600 dark:text-ink-300 leading-relaxed">{post.excerpt}</p>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-ink-200 dark:border-ink-800">
          <div className="flex flex-wrap gap-1.5">
            {(post.tags || []).map((t) => (
              <span key={t} className="tag">#{t}</span>
            ))}
          </div>
          <button onClick={toggleBookmark} className="btn-ghost text-sm">
            <span aria-hidden>{bookmarked ? '★' : '☆'}</span>
            {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        </div>
      </motion.header>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
        <div
          className="prose prose-stone dark:prose-invert max-w-none prose-headings:font-serif prose-headings:tracking-tight prose-a:text-accent prose-a:font-medium hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {post.links && post.links.length > 0 && (
          <section className="mt-12 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-100/50 dark:bg-ink-800/30 p-6">
            <div className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400">Further reading</div>
            <ul className="mt-3 space-y-2">
              {post.links.map((l, i) => (
                <li key={i}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-accent hover:underline"
                  >
                    {l.label || l.url}
                    <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {related.length > 0 && (
        <section className="border-t border-ink-200 dark:border-ink-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
            <h2 className="font-serif text-2xl font-semibold text-ink-900 dark:text-ink-50">More in {categoryLabel(post.category)}</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <Link key={p.slug} to={`/post/${p.slug}`} className="group">
                  <div className="text-xs uppercase tracking-wider text-accent font-medium">{categoryLabel(p.category)}</div>
                  <div className="mt-1 font-serif text-lg font-semibold text-ink-900 dark:text-ink-50 group-hover:text-accent transition-colors">
                    {p.title}
                  </div>
                  <div className="mt-1 text-sm text-ink-500 dark:text-ink-400">{formatDate(p.date)}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
