import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { categoryLabel } from '../data/categories.js'
import { formatDate, readingTime } from '../lib/markdown.js'

export default function PostCard({ post, variant = 'default' }) {
  const isFeature = variant === 'feature'
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`group relative rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-800/40 overflow-hidden hover:border-ink-300 dark:hover:border-ink-700 hover:shadow-sm transition-all ${
        isFeature ? 'md:flex md:items-stretch' : ''
      }`}
    >
      {post.image && (
        <Link
          to={`/post/${post.slug}`}
          className={`block overflow-hidden ${isFeature ? 'md:w-1/2 aspect-[16/10] md:aspect-auto' : 'aspect-[16/9]'}`}
        >
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
      )}
      <div className={`p-5 sm:p-6 flex flex-col ${isFeature ? 'md:w-1/2 md:p-8' : ''}`}>
        <div className="flex items-center gap-3 text-xs">
          <Link
            to={`/blog?category=${post.category}`}
            className="font-medium uppercase tracking-wider text-accent hover:underline"
          >
            {categoryLabel(post.category)}
          </Link>
          <span className="text-ink-400">·</span>
          <time className="text-ink-500 dark:text-ink-400">{formatDate(post.date)}</time>
          <span className="text-ink-400">·</span>
          <span className="text-ink-500 dark:text-ink-400">{readingTime(post.content)}</span>
        </div>
        <h3 className={`mt-3 font-serif font-semibold text-ink-900 dark:text-ink-50 ${isFeature ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
          <Link to={`/post/${post.slug}`} className="hover:text-accent transition-colors">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && (
          <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300 line-clamp-3">{post.excerpt}</p>
        )}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {post.tags.slice(0, 4).map((t) => (
              <span key={t} className="tag">#{t}</span>
            ))}
          </div>
        )}
        <div className="mt-5 pt-4 border-t border-ink-100 dark:border-ink-800">
          <Link
            to={`/post/${post.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:gap-2 transition-all"
          >
            Read more
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
