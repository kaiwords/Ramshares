import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/categories.js'

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 dark:border-ink-800 mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="font-serif text-lg font-semibold text-ink-900 dark:text-ink-50">
            Ramshares<span className="text-accent">.</span>
          </div>
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-400 max-w-xs">
            Writing on practice, books, money, technology, and the everyday.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400">Browse</div>
          <ul className="mt-3 space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/blog?category=${c.slug}`} className="text-ink-700 dark:text-ink-200 hover:text-accent">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400">Site</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="text-ink-700 dark:text-ink-200 hover:text-accent">Home</Link>
            </li>
            <li>
              <Link to="/blog" className="text-ink-700 dark:text-ink-200 hover:text-accent">All posts</Link>
            </li>
            <li>
              <Link to="/admin/login" className="text-ink-500 dark:text-ink-400 hover:text-accent">Admin</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-200 dark:border-ink-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 text-xs text-ink-500 dark:text-ink-400 flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Ramshares. All rights reserved.</span>
          <span>Made with care.</span>
        </div>
      </div>
    </footer>
  )
}
