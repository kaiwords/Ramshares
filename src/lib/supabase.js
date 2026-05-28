import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !key) {
  console.error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env')
}

export const supabase = createClient(url, key, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: 'ramshares.auth',
  },
})

const POST_COLUMNS = 'slug,title,category,date,excerpt,content,image,tags,links,draft,created_at,updated_at'

function rowToPost(row) {
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    date: new Date(row.date),
    excerpt: row.excerpt || '',
    content: row.content || '',
    image: row.image || '',
    tags: Array.isArray(row.tags) ? row.tags : [],
    links: Array.isArray(row.links) ? row.links : [],
    draft: Boolean(row.draft),
  }
}

function postToRow(post) {
  const date = post.date instanceof Date ? post.date : new Date(post.date)
  return {
    slug: post.slug,
    title: post.title,
    category: post.category,
    date: date.toISOString().slice(0, 10),
    excerpt: post.excerpt || '',
    content: post.content || '',
    image: post.image || '',
    tags: Array.isArray(post.tags) ? post.tags : [],
    links: Array.isArray(post.links) ? post.links : [],
    draft: Boolean(post.draft),
  }
}

export async function fetchPosts() {
  const { data, error } = await supabase
    .from('posts')
    .select(POST_COLUMNS)
    .order('date', { ascending: false })
  if (error) throw error
  return (data || []).map(rowToPost)
}

export async function upsertPost(post, originalSlug) {
  if (originalSlug && originalSlug !== post.slug) {
    const { error: delErr } = await supabase.from('posts').delete().eq('slug', originalSlug)
    if (delErr) throw delErr
  }
  const { data, error } = await supabase
    .from('posts')
    .upsert(postToRow(post), { onConflict: 'slug' })
    .select(POST_COLUMNS)
    .single()
  if (error) throw error
  return rowToPost(data)
}

export async function deletePostBySlug(slug) {
  const { error } = await supabase.from('posts').delete().eq('slug', slug)
  if (error) throw error
}
