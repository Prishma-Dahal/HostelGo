import { createContext, useContext, useMemo, useState } from 'react'
import { loginRequest } from '../api/auth.js'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

// The access token is kept in memory only (never localStorage), so XSS cannot steal it.
// Only the non-sensitive profile is kept in sessionStorage so a page refresh keeps the UI.
let accessToken = null
export const getAccessToken = () => accessToken

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('hs_user')) || null
    } catch {
      return null
    }
  })

  const login = async (credentials) => {
    const data = await loginRequest(credentials)
    accessToken = data.accessToken
    sessionStorage.setItem('hs_user', JSON.stringify(data.user))
    setUser(data.user)
    return data.user
  }

  const logout = () => {
    accessToken = null
    sessionStorage.removeItem('hs_user')
    setUser(null)
  }

  const value = useMemo(() => ({ user, login, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
