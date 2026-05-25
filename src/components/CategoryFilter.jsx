import { CATEGORIES } from '../data/categories.js'

export default function CategoryFilter({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onChange('')}
        className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
          !value
            ? 'bg-ink-900 text-ink-50 dark:bg-ink-50 dark:text-ink-900 border-transparent'
            : 'border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-300 hover:border-ink-400'
        }`}
      >
        All
      </button>
      {CATEGORIES.map((c) => {
        const active = value === c.slug
        return (
          <button
            type="button"
            key={c.slug}
            onClick={() => onChange(c.slug)}
            className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
              active
                ? 'bg-accent text-white border-transparent'
                : 'border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-300 hover:border-accent hover:text-accent'
            }`}
          >
            {c.label}
          </button>
        )
      })}
    </div>
  )
}
