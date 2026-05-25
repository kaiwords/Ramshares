import frontMatter from 'front-matter'
import { marked } from 'marked'

marked.setOptions({ gfm: true, breaks: false })

export function slugify(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80)
}

export function parsePost(raw, fallbackSlug) {
  const { attributes, body } = frontMatter(raw)
  const date = attributes.date ? new Date(attributes.date) : new Date()
  return {
    slug: attributes.slug || fallbackSlug,
    title: attributes.title || 'Untitled',
    category: (attributes.category || 'lifestyle').toLowerCase(),
    date: isNaN(date.getTime()) ? new Date() : date,
    tags: Array.isArray(attributes.tags) ? attributes.tags : [],
    links: Array.isArray(attributes.links) ? attributes.links : [],
    image: attributes.image || '',
    excerpt: attributes.excerpt || '',
    draft: Boolean(attributes.draft),
    content: body,
  }
}

export function renderMarkdown(md) {
  return marked.parse(md || '')
}

export function readingTime(text) {
  const words = (text || '').trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.round(words / 220))
  return `${minutes} min read`
}

export function makeExcerpt(text, max = 180) {
  const plain = String(text || '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#*_>`~]/g, '')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
  if (plain.length <= max) return plain
  return plain.slice(0, max - 1).trimEnd() + '…'
}

export function formatDate(d) {
  const date = d instanceof Date ? d : new Date(d)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
