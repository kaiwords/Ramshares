import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/blog', label: 'Blog' },
]

export default function Navbar() {
  const { isAuthenticated, signOut } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  async function handleLogout() {
    await signOut()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200/70 dark:border-ink-700/60 bg-ink-50/80 dark:bg-ink-900/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-4">
        <Link to="/" className="font-serif text-xl font-semibold tracking-tight text-ink-900 dark:text-ink-50">
          Ramshares<span className="text-accent">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-3 py-2 text-sm rounded-md transition-colors ${
                  isActive
                    ? 'text-ink-900 dark:text-ink-50 bg-ink-100 dark:bg-ink-800'
                    : 'text-ink-600 dark:text-ink-300 hover:text-ink-900 dark:hover:text-ink-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {isAuthenticated ? (
            <>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `px-3 py-2 text-sm rounded-md ${
                    isActive ? 'text-accent' : 'text-ink-600 dark:text-ink-300 hover:text-accent'
                  }`
                }
              >
                Admin
              </NavLink>
              <button onClick={handleLogout} className="px-3 py-2 text-sm text-ink-600 dark:text-ink-300 hover:text-ink-900 dark:hover:text-ink-50">
                Sign out
              </button>
            </>
          ) : (
            <NavLink to="/admin/login" className="px-3 py-2 text-sm text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-ink-50">
              Sign in
            </NavLink>
          )}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-900">
          <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm ${
                    isActive
                      ? 'bg-ink-100 dark:bg-ink-800 text-ink-900 dark:text-ink-50'
                      : 'text-ink-600 dark:text-ink-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <>
                <NavLink to="/admin" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-sm text-accent">
                  Admin
                </NavLink>
                <button
                  onClick={() => {
                    setOpen(false)
                    handleLogout()
                  }}
                  className="px-3 py-2 rounded-md text-sm text-left text-ink-600 dark:text-ink-300"
                >
                  Sign out
                </button>
              </>
            ) : (
              <NavLink to="/admin/login" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-sm text-ink-500 dark:text-ink-400">
                Sign in
              </NavLink>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
