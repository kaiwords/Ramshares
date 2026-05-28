import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { makeExcerpt, slugify } from '../lib/markdown.js'
import {
  deletePostBySlug,
  fetchPosts,
  upsertPost as upsertPostRow,
} from '../lib/supabase.js'
import { useAuth } from './AuthContext.jsx'

const PostContext = createContext(null)

export function PostProvider({ children }) {
  const { session } = useAuth()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const rows = await fetchPosts()
      setPosts(rows)
    } catch (err) {
      console.error('fetchPosts failed', err)
      setError(err.message || 'Failed to load posts')
      setPosts([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    reload()
  }, [reload, session?.user?.id])

  const publishedPosts = useMemo(() => posts.filter((p) => !p.draft), [posts])

  const getBySlug = useCallback(
    (slug) => posts.find((p) => p.slug === slug) || null,
    [posts]
  )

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
      const saved = await upsertPostRow(post, draft.originalSlug)
      setPosts((prev) => {
        const removed = prev.filter(
          (p) => p.slug !== saved.slug && p.slug !== draft.originalSlug
        )
        const next = [...removed, saved]
        next.sort((a, b) => b.date - a.date)
        return next
      })
      return { slug: saved.slug }
    },
    []
  )

  const deletePost = useCallback(async (slug) => {
    await deletePostBySlug(slug)
    setPosts((prev) => prev.filter((p) => p.slug !== slug))
    return { slug }
  }, [])

  const value = {
    posts,
    publishedPosts,
    loading,
    error,
    reload,
    getBySlug,
    upsertPost,
    deletePost,
  }
  return <PostContext.Provider value={value}>{children}</PostContext.Provider>
}

export function usePosts() {
  return useContext(PostContext)
}
