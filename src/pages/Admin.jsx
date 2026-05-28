import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePosts } from '../context/PostContext.jsx'
import { CATEGORIES, categoryLabel } from '../data/categories.js'
import { formatDate } from '../lib/markdown.js'

export default function Admin() {
  const { posts, deletePost, loading, error } = usePosts()
  const [filter, setFilter] = useState('')
  const [status, setStatus] = useState('all')
  const [busy, setBusy] = useState('')

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      if (status === 'draft' && !p.draft) return false
      if (status === 'published' && p.draft) return false
      if (!filter) return true
      const q = filter.toLowerCase()
      return p.title.toLowerCase().includes(q) || p.slug.includes(q)
    })
  }, [posts, filter, status])

  async function handleDelete(slug, title) {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return
    setBusy(slug)
    try {
      await deletePost(slug)
    } catch (err) {
      alert(`Delete failed: ${err.message}`)
    } finally {
      setBusy('')
    }
  }

  const counts = useMemo(() => {
    const out = { all: posts.length, draft: 0, published: 0 }
    for (const p of posts) {
      if (p.draft) out.draft += 1
      else out.published += 1
    }
    return out
  }, [posts])

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 md:py-14">
      <header className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-accent font-semibold">Admin</div>
          <h1 className="mt-1 font-serif text-3xl md:text-4xl font-semibold text-ink-900 dark:text-ink-50">Your posts</h1>
          <p className="mt-2 text-ink-500 dark:text-ink-400">
            Changes are saved to Supabase and go live immediately.
          </p>
        </div>
        <Link to="/admin/new" className="btn-primary">+ New post</Link>
      </header>

      <div className="grid gap-3 sm:grid-cols-3 mb-6">
        <Stat label="All" value={counts.all} active={status === 'all'} onClick={() => setStatus('all')} />
        <Stat label="Published" value={counts.published} active={status === 'published'} onClick={() => setStatus('published')} />
        <Stat label="Drafts" value={counts.draft} active={status === 'draft'} onClick={() => setStatus('draft')} />
      </div>

      <div className="mb-4">
        <input
          className="input"
          placeholder="Filter by title or slug…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      {error && (
        <div className="mb-4 rounded-md border border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-ink-200 dark:border-ink-800 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-ink-500 dark:text-ink-400">Loading posts…</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-ink-500 dark:text-ink-400">No posts match.</div>
        ) : (
          <ul className="divide-y divide-ink-200 dark:divide-ink-800 bg-white dark:bg-ink-800/30">
            {filtered.map((p) => (
              <li key={p.slug} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    {p.draft && (
                      <span className="rounded bg-amber-200/60 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 px-1.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold">
                        Draft
                      </span>
                    )}
                    <Link to={`/post/${p.slug}`} className="font-serif font-semibold text-ink-900 dark:text-ink-50 truncate hover:text-accent">
                      {p.title}
                    </Link>
                  </div>
                  <div className="mt-1 text-xs text-ink-500 dark:text-ink-400 flex flex-wrap gap-x-3 gap-y-1">
                    <span>{categoryLabel(p.category)}</span>
                    <span>·</span>
                    <span>{formatDate(p.date)}</span>
                    <span>·</span>
                    <span className="font-mono">{p.slug}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Link to={`/post/${p.slug}`} className="btn-ghost text-xs">View</Link>
                  <Link to={`/admin/edit/${p.slug}`} className="btn-secondary text-xs">Edit</Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.slug, p.title)}
                    disabled={busy === p.slug}
                    className="btn-ghost text-xs text-red-600 dark:text-red-400"
                  >
                    {busy === p.slug ? 'Deleting…' : 'Delete'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <section className="mt-10">
        <h2 className="font-serif text-lg font-semibold text-ink-900 dark:text-ink-50">Categories</h2>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
          Categories are defined in <code className="font-mono text-xs">src/data/categories.js</code>. Edit that file to add or rename them.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <span key={c.slug} className="tag">{c.label}</span>
          ))}
        </div>
      </section>
    </div>
  )
}

function Stat({ label, value, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border px-5 py-4 text-left transition-colors ${
        active
          ? 'border-accent bg-accent/5'
          : 'border-ink-200 dark:border-ink-800 hover:border-ink-300 dark:hover:border-ink-700'
      }`}
    >
      <div className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400">{label}</div>
      <div className="mt-1 text-2xl font-serif font-semibold text-ink-900 dark:text-ink-50">{value}</div>
    </button>
  )
}
