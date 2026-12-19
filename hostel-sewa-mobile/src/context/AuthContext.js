import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { Platform } from 'react-native'
import * as SecureStore from 'expo-secure-store'

const AuthContext = createContext(null)
const KEY = 'hostelsewa_session'

// Tokens go in the phone's secure storage (Keychain / Keystore), never plain AsyncStorage.
// SecureStore does not exist on web, so we fall back to localStorage only for web testing.
const storage = {
  get: async () => (Platform.OS === 'web' ? localStorage.getItem(KEY) : SecureStore.getItemAsync(KEY)),
  set: async (v) => (Platform.OS === 'web' ? localStorage.setItem(KEY, v) : SecureStore.setItemAsync(KEY, v)),
  del: async () => (Platform.OS === 'web' ? localStorage.removeItem(KEY) : SecureStore.deleteItemAsync(KEY)),
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null) // { token, user } | { guest: true }
  const [booting, setBooting] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const raw = await storage.get()
        if (raw) setSession(JSON.parse(raw))
      } catch {}
      setBooting(false)
    })()
  }, [])

  const signIn = useCallback(async (data) => {
    setSession(data)
    try { await storage.set(JSON.stringify(data)) } catch {}
  }, [])
  const continueAsGuest = useCallback(() => setSession({ guest: true }), [])
  const signOut = useCallback(async () => {
    setSession(null)
    try { await storage.del() } catch {}
  }, [])

  const value = useMemo(() => ({ session, booting, signIn, signOut, continueAsGuest }), [session, booting, signIn, signOut, continueAsGuest])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
