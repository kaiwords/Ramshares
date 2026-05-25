import { useMemo, useState } from 'react'
import { CATEGORIES } from '../data/categories.js'
import { makeExcerpt, renderMarkdown, slugify } from '../lib/markdown.js'

const emptyLink = () => ({ label: '', url: '' })

function toDateInputValue(d) {
  const date = d instanceof Date ? d : new Date(d || Date.now())
  const offset = date.getTimezoneOffset()
  const local = new Date(date.getTime() - offset * 60000)
  return local.toISOString().slice(0, 10)
}

export default function Editor({ initial, onSubmit, onDelete, submitting }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [slug, setSlug] = useState(initial?.slug || '')
  const [category, setCategory] = useState(initial?.category || CATEGORIES[0].slug)
  const [date, setDate] = useState(toDateInputValue(initial?.date))
  const [image, setImage] = useState(initial?.image || '')
  const [tagsText, setTagsText] = useState((initial?.tags || []).join(', '))
  const [excerpt, setExcerpt] = useState(initial?.excerpt || '')
  const [content, setContent] = useState(initial?.content || '')
  const [draft, setDraft] = useState(Boolean(initial?.draft))
  const [links, setLinks] = useState(initial?.links?.length ? initial.links : [])
  const [preview, setPreview] = useState(false)
  const [error, setError] = useState('')

  const effectiveSlug = slug.trim() ? slugify(slug) : slugify(title)
  const computedExcerpt = excerpt.trim() || makeExcerpt(content)

  const renderedHtml = useMemo(() => renderMarkdown(content), [content])

  function setLink(i, key, value) {
    setLinks((prev) => prev.map((l, idx) => (idx === i ? { ...l, [key]: value } : l)))
  }

  function addLink() {
    setLinks((prev) => [...prev, emptyLink()])
  }

  function removeLink(i) {
    setLinks((prev) => prev.filter((_, idx) => idx !== i))
  }

  async function handleSubmit(e, publishOverride) {
    e?.preventDefault()
    setError('')
    if (!title.trim()) {
      setError('Title is required.')
      return
    }
    const draftFlag = typeof publishOverride === 'boolean' ? !publishOverride : draft
    try {
      await onSubmit({
        slug: effectiveSlug,
        originalSlug: initial?.slug,
        title: title.trim(),
        category,
        date,
        tags: tagsText.split(',').map((t) => t.trim()).filter(Boolean),
        links: links.filter((l) => l.url.trim()),
        image: image.trim(),
        excerpt: computedExcerpt,
        draft: draftFlag,
        content,
      })
    } catch (err) {
      setError(err?.message || 'Save failed')
    }
  }

  return (
    <form onSubmit={(e) => handleSubmit(e)} className="space-y-6">
      {error && (
        <div className="rounded-md border border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
          {error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">Title</span>
          <input
            className="input mt-1.5 text-lg font-medium"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="A clear, specific title"
            required
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">Slug</span>
          <input
            className="input mt-1.5"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder={effectiveSlug || 'auto-from-title'}
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">Date</span>
          <input
            type="date"
            className="input mt-1.5"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">Category</span>
          <select className="input mt-1.5" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>{c.label}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">Tags (comma-separated)</span>
          <input
            className="input mt-1.5"
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            placeholder="meditation, habits"
          />
        </label>
        <label className="block md:col-span-2">
          <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">Featured image URL</span>
          <input
            className="input mt-1.5"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://…"
          />
        </label>
        <label className="block md:col-span-2">
          <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">Excerpt (optional)</span>
          <textarea
            className="input mt-1.5"
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder={computedExcerpt || 'Short summary shown on cards'}
          />
        </label>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">External links</span>
          <button type="button" onClick={addLink} className="text-xs font-medium text-accent hover:underline">+ Add link</button>
        </div>
        {links.length === 0 && (
          <p className="text-xs text-ink-500 dark:text-ink-400">No external links. References and further-reading links appear at the bottom of the post.</p>
        )}
        <div className="space-y-2">
          {links.map((l, i) => (
            <div key={i} className="grid gap-2 md:grid-cols-[1fr_2fr_auto]">
              <input className="input" placeholder="Label" value={l.label} onChange={(e) => setLink(i, 'label', e.target.value)} />
              <input className="input" placeholder="https://…" value={l.url} onChange={(e) => setLink(i, 'url', e.target.value)} />
              <button type="button" onClick={() => removeLink(i)} className="btn-ghost text-red-600">Remove</button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">Content (Markdown)</span>
          <button
            type="button"
            onClick={() => setPreview((v) => !v)}
            className="text-xs font-medium text-accent hover:underline"
          >
            {preview ? 'Edit' : 'Preview'}
          </button>
        </div>
        {preview ? (
          <div
            className="prose prose-stone dark:prose-invert max-w-none rounded-md border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-800/40 p-6 min-h-[300px]"
            dangerouslySetInnerHTML={{ __html: renderedHtml || '<em>Nothing to preview yet.</em>' }}
          />
        ) : (
          <textarea
            className="input font-mono text-sm leading-relaxed"
            rows={18}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={'Write in Markdown.\n\n## Heading\nA paragraph.\n\n- list item\n\n> a quote'}
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-ink-200 dark:border-ink-800">
        <label className="flex items-center gap-2 text-sm text-ink-700 dark:text-ink-200">
          <input type="checkbox" checked={draft} onChange={(e) => setDraft(e.target.checked)} />
          Save as draft
        </label>
        <div className="flex flex-wrap items-center gap-2">
          {onDelete && (
            <button type="button" onClick={onDelete} className="btn-ghost text-red-600 dark:text-red-400">
              Delete
            </button>
          )}
          <button type="button" onClick={(e) => handleSubmit(e, false)} disabled={submitting} className="btn-secondary">
            Save draft
          </button>
          <button type="button" onClick={(e) => handleSubmit(e, true)} disabled={submitting} className="btn-primary">
            {submitting ? 'Saving…' : 'Publish'}
          </button>
        </div>
      </div>
    </form>
  )
}
