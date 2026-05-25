import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { usePosts } from '../context/PostContext.jsx'
import { CATEGORIES, categoryLabel } from '../data/categories.js'
import PostCard from '../components/PostCard.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'

export default function Blog() {
  const { publishedPosts } = usePosts()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || ''
  const search = params.get('q') || ''

  const filtered = useMemo(() => {
    let list = publishedPosts
    if (category) list = list.filter((p) => p.category === category)
    if (search) {
      const q = search.toLowerCase()
      list = list.filter((p) => {
        return (
          p.title.toLowerCase().includes(q) ||
          (p.excerpt || '').toLowerCase().includes(q) ||
          (p.content || '').toLowerCase().includes(q) ||
          (p.tags || []).some((t) => t.toLowerCase().includes(q))
        )
      })
    }
    return list
  }, [publishedPosts, category, search])

  function updateParam(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const meta = CATEGORIES.find((c) => c.slug === category)

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 md:py-14">
      <header className="mb-8 md:mb-10">
        <div className="text-xs uppercase tracking-[0.18em] text-accent font-semibold">
          {category ? categoryLabel(category) : 'All posts'}
        </div>
        <h1 className="mt-2 font-serif text-3xl md:text-4xl font-semibold text-ink-900 dark:text-ink-50">
          {meta ? meta.label : 'The Blog'}
        </h1>
        <p className="mt-3 text-ink-600 dark:text-ink-300 max-w-2xl">
          {meta ? meta.blurb : 'Writing and short notes, across every topic on the site.'}
        </p>
      </header>

      <div className="mb-8 md:mb-10 flex flex-col items-center gap-4">
        <input
          className="input w-full max-w-md"
          type="search"
          value={search}
          onChange={(e) => updateParam('q', e.target.value)}
          placeholder="Search posts…"
        />
        <CategoryFilter value={category} onChange={(c) => updateParam('category', c)} />
        <div className="text-xs text-ink-500 dark:text-ink-400">
          {filtered.length} {filtered.length === 1 ? 'post' : 'posts'}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-ink-300 dark:border-ink-700 p-10 text-center text-ink-500 dark:text-ink-400">
          No posts match those filters.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      )}
    </div>
  )
}
