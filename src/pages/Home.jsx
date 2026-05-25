import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usePosts } from '../context/PostContext.jsx'
import { CATEGORIES } from '../data/categories.js'
import PostCard from '../components/PostCard.jsx'

export default function Home() {
  const { publishedPosts } = usePosts()
  const [feature, ...rest] = publishedPosts
  const recent = rest.slice(0, 6)

  return (
    <div>
      <section className="border-b border-ink-200 dark:border-ink-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <div className="text-xs uppercase tracking-[0.18em] text-accent font-semibold">Writing &amp; ideas</div>
            <h1 className="mt-4 font-serif text-4xl md:text-6xl font-semibold tracking-tight text-ink-900 dark:text-ink-50">
              Writing on practice, books, money, and the everyday.
            </h1>
            <p className="mt-6 text-lg text-ink-600 dark:text-ink-300 leading-relaxed">
              Ramshares covers spirituality, books, finance, technology, business, and lifestyle —
              examining the ideas, habits, and small choices that shape a considered life.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/blog" className="btn-primary">
                Read the blog
                <span aria-hidden>→</span>
              </Link>
              <Link to="/blog?category=spiritual" className="btn-secondary">
                Start with Spiritual
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink-900 dark:text-ink-50">Latest writing</h2>
          <Link to="/blog" className="text-sm font-medium text-accent hover:underline">View all →</Link>
        </div>

        {publishedPosts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-ink-300 dark:border-ink-700 p-10 text-center text-ink-500 dark:text-ink-400">
            No posts yet. Sign in to <Link to="/admin/login" className="text-accent hover:underline">admin</Link> to publish your first one.
          </div>
        ) : (
          <>
            {feature && (
              <div className="mb-8">
                <PostCard post={feature} variant="feature" />
              </div>
            )}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recent.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </>
        )}
      </section>

      <section className="border-t border-ink-200 dark:border-ink-800 bg-ink-100/50 dark:bg-ink-800/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <h2 className="font-serif text-2xl font-semibold text-ink-900 dark:text-ink-50">Browse by topic</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to={`/blog?category=${c.slug}`}
                className="group rounded-xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-800/40 p-5 hover:border-accent transition-colors"
              >
                <div className="text-xs uppercase tracking-wider text-accent font-medium">{c.label}</div>
                <div className="mt-2 text-ink-700 dark:text-ink-200">{c.blurb}</div>
                <div className="mt-4 text-sm text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  Read posts →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
