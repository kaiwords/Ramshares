import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { loadBuiltinPosts } from '../data/posts.js'
import { makeExcerpt, slugify } from '../lib/markdown.js'

const PostContext = createContext(null)
const STORAGE_KEY = 'ramshares.posts.v1'
const ADMIN_TOKEN = import.meta.env.VITE_ADMIN_TOKEN || 'dev-token'
const IS_DEV = import.meta.env.DEV

function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { posts: {}, deletes: [] }
    const parsed = JSON.parse(raw)
    return { posts: parsed.posts || {}, deletes: parsed.deletes || [] }
  } catch {
    return { posts: {}, deletes: [] }
  }
}

function saveLocal(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

function reviveDates(p) {
  return { ...p, date: p.date instanceof Date ? p.date : new Date(p.date) }
}

async function devSave(body) {
  const res = await fetch('/__admin/save', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-admin-token': ADMIN_TOKEN },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `HTTP ${res.status}`)
  return res.json()
}

async function devDelete(slug) {
  const res = await fetch('/__admin/delete', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-admin-token': ADMIN_TOKEN },
    body: JSON.stringify({ slug }),
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `HTTP ${res.status}`)
  return res.json()
}

export function PostProvider({ children }) {
  const builtins = useMemo(() => loadBuiltinPosts(), [])
  const [local, setLocal] = useState(loadLocal)

  useEffect(() => {
    saveLocal(local)
  }, [local])

  const posts = useMemo(() => {
    const byId = new Map()
    for (const p of builtins) byId.set(p.slug, p)
    for (const slug of local.deletes) byId.delete(slug)
    for (const [slug, p] of Object.entries(local.posts)) byId.set(slug, reviveDates(p))
    const all = [...byId.values()]
    all.sort((a, b) => b.date - a.date)
    return all
  }, [builtins, local])

  const publishedPosts = useMemo(() => posts.filter((p) => !p.draft), [posts])

  const getBySlug = useCallback((slug) => posts.find((p) => p.slug === slug) || null, [posts])

  const upsertPost = useCallback(
    async (draft) => {
      const slug = slugify(draft.slug || draft.title)
      if (!slug) throw new Error('Title is required.')
      if (!draft.title) throw new Error('Title is required.')
      if (!draft.category) throw new Error('Category is required.')
      const post = {
        slug,
        title: draft.title.trim(),
        category: draft.category,
        date: draft.date ? new Date(draft.date) : new Date(),
        tags: Array.isArray(draft.tags) ? draft.tags : [],
        links: Array.isArray(draft.links) ? draft.links : [],
        image: draft.image || '',
        excerpt: draft.excerpt || makeExcerpt(draft.content || ''),
        draft: Boolean(draft.draft),
        content: draft.content || '',
      }

      let mode = 'local'
      if (IS_DEV) {
        try {
          await devSave({
            slug,
            originalSlug: draft.originalSlug,
            title: post.title,
            category: post.category,
            date: post.date.toISOString().slice(0, 10),
            tags: post.tags,
            links: post.links,
            image: post.image,
            excerpt: post.excerpt,
            draft: post.draft,
            content: post.content,
          })
          mode = 'file'
        } catch (err) {
          console.warn('admin-api save failed, falling back to localStorage', err)
        }
      }

      setLocal((prev) => {
        const nextPosts = { ...prev.posts }
        const nextDeletes = prev.deletes.filter((s) => s !== slug)
        if (draft.originalSlug && draft.originalSlug !== slug) {
          delete nextPosts[draft.originalSlug]
        }
        if (mode === 'file') {
          // File on disk is the source of truth in dev — drop any local override.
          delete nextPosts[slug]
        } else {
          nextPosts[slug] = { ...post, date: post.date.toISOString() }
        }
        return { posts: nextPosts, deletes: nextDeletes }
      })

      return { slug, mode }
    },
    []
  )

  const deletePost = useCallback(
    async (slug) => {
      let mode = 'local'
      if (IS_DEV) {
        try {
          await devDelete(slug)
          mode = 'file'
        } catch (err) {
          console.warn('admin-api delete failed, falling back to localStorage', err)
        }
      }
      setLocal((prev) => {
        const nextPosts = { ...prev.posts }
        delete nextPosts[slug]
        const isBuiltin = builtins.some((b) => b.slug === slug)
        const nextDeletes = isBuiltin && mode !== 'file' ? [...new Set([...prev.deletes, slug])] : prev.deletes
        return { posts: nextPosts, deletes: nextDeletes }
      })
      return { slug, mode }
    },
    [builtins]
  )

  const value = {
    posts,
    publishedPosts,
    getBySlug,
    upsertPost,
    deletePost,
    isDev: IS_DEV,
  }
  return <PostContext.Provider value={value}>{children}</PostContext.Provider>
}

export function usePosts() {
  return useContext(PostContext)
}
