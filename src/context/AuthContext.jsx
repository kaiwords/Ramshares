import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)
const STORAGE_KEY = 'ramshares.auth'

const EXPECTED_USER = import.meta.env.VITE_ADMIN_USER || 'admin'
const EXPECTED_PASS = import.meta.env.VITE_ADMIN_PASS || 'changeme'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch {}
  }, [])

  function login(username, password) {
    if (username === EXPECTED_USER && password === EXPECTED_PASS) {
      const u = { username, loggedInAt: new Date().toISOString() }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(u))
      } catch {}
      setUser(u)
      return { ok: true }
    }
    return { ok: false, error: 'Invalid credentials' }
  }

  function logout() {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {}
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
