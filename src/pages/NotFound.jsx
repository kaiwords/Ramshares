import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-24 text-center">
      <div className="text-xs uppercase tracking-[0.18em] text-accent font-semibold">404</div>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-ink-900 dark:text-ink-50">Page not found</h1>
      <p className="mt-3 text-ink-500 dark:text-ink-400">The page you were looking for has wandered off.</p>
      <Link to="/" className="btn-primary mt-6 inline-flex">Take me home</Link>
    </div>
  )
}
