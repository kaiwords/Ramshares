import { parsePost, makeExcerpt } from '../lib/markdown.js'

const modules = import.meta.glob('/content/posts/*.md', { eager: true, query: '?raw', import: 'default' })

function fileSlug(path) {
  const m = path.match(/\/([^/]+)\.md$/)
  return m ? m[1] : ''
}

export function loadBuiltinPosts() {
  return Object.entries(modules)
    .map(([path, raw]) => {
      const slug = fileSlug(path)
      const post = parsePost(raw, slug)
      if (!post.excerpt) post.excerpt = makeExcerpt(post.content)
      return post
    })
    .filter((p) => p.slug)
}
