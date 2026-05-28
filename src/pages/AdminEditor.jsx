import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePosts } from '../context/PostContext.jsx'
import Editor from '../components/Editor.jsx'

export default function AdminEditor() {
  const { slug } = useParams()
  const { getBySlug, upsertPost, deletePost, loading } = usePosts()
  const initial = slug ? getBySlug(slug) : null
  const isNew = !slug
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()

  if (slug && !loading && !initial) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-2xl text-ink-900 dark:text-ink-50">Post not found</h1>
        <Link to="/admin" className="btn-secondary mt-6 inline-flex">Back to admin</Link>
      </div>
    )
  }

  if (slug && loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-ink-500 dark:text-ink-400">
        Loading post…
      </div>
    )
  }

  async function handleSubmit(draft) {
    setSubmitting(true)
    setNotice('')
    try {
      const res = await upsertPost(draft)
      setNotice(`Saved. Live at /post/${res.slug}.`)
      if (isNew) {
        navigate(`/admin/edit/${res.slug}`, { replace: true })
      }
    } catch (err) {
      setNotice('')
      alert(`Save failed: ${err.message}`)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    if (!initial) return
    if (!window.confirm(`Delete "${initial.title}"? This cannot be undone.`)) return
    try {
      await deletePost(initial.slug)
      navigate('/admin', { replace: true })
    } catch (err) {
      alert(`Delete failed: ${err.message}`)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 md:py-14">
      <header className="flex flex-wrap items-end justify-between gap-3 mb-6">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-accent font-semibold">
            {isNew ? 'New post' : 'Editing'}
          </div>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-ink-900 dark:text-ink-50">
            {isNew ? 'Write something' : initial.title}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/admin" className="btn-ghost">← Back</Link>
          {!isNew && (
            <Link to={`/post/${initial.slug}`} className="btn-secondary">View</Link>
          )}
        </div>
      </header>

      {notice && (
        <div className="mb-6 rounded-md border border-emerald-300 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 px-4 py-3 text-sm">
          {notice}
        </div>
      )}

      <Editor
        initial={initial}
        submitting={submitting}
        onSubmit={handleSubmit}
        onDelete={!isNew ? handleDelete : undefined}
      />
    </div>
  )
}
