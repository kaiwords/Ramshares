import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { signIn, isAuthenticated, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const dest = location.state?.from || '/admin'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && isAuthenticated) {
    navigate(dest, { replace: true })
    return null
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await signIn(email, password)
      if (res.ok) navigate(dest, { replace: true })
      else setError(res.error || 'Sign-in failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 py-16">
      <div className="rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-800/40 p-8">
        <h1 className="font-serif text-2xl font-semibold text-ink-900 dark:text-ink-50">Admin sign in</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
          Use the email and password for your Supabase Auth account.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-md border border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-800 text-red-700 dark:text-red-300 px-3 py-2 text-sm">
              {error}
            </div>
          )}
          <label className="block">
            <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">Email</span>
            <input
              className="input mt-1.5"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400">Password</span>
            <input
              className="input mt-1.5"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          <button type="submit" className="btn-primary w-full" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <div className="mt-6 text-sm text-ink-500 dark:text-ink-400">
          <Link to="/" className="hover:text-accent">← Back to site</Link>
        </div>
      </div>
    </div>
  )
}
