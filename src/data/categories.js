export const CATEGORIES = [
  { slug: 'spiritual', label: 'Spiritual', blurb: 'Practice, presence, and the inner life.' },
  { slug: 'books', label: 'Books', blurb: 'Notes from what I read.' },
  { slug: 'finance', label: 'Finance', blurb: 'Money, investing, long-term thinking.' },
  { slug: 'tech', label: 'Tech', blurb: 'Tools, code, and the systems behind them.' },
  { slug: 'lifestyle', label: 'Lifestyle', blurb: 'Habits, growth, and daily life.' },
]

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug)

export function categoryLabel(slug) {
  const c = CATEGORIES.find((x) => x.slug === slug)
  return c ? c.label : slug
}
