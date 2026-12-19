// All calls to your Express backend live here, so the UI never changes when the API does.
// VITE_USE_MOCK=true  -> works with no backend (fake users below).
// VITE_USE_MOCK=false -> calls POST /api/auth/login, /register, /forgot-password.

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const BASE = import.meta.env.VITE_API_URL || '/api'
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const MOCK_USERS = [
  { email: 'owner@hostelsewa.com', password: 'Password@123', role: 'owner', name: 'Sita Sharma', hostel: 'Sunrise Hostel' },
  { email: 'warden@hostelsewa.com', password: 'Password@123', role: 'warden', name: 'Ram Thapa', hostel: 'Sunrise Hostel' },
  { email: 'admin@hostelsewa.com', password: 'Password@123', role: 'admin', name: 'Platform Admin', hostel: null },
]

async function request(path, body, isForm = false) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    credentials: 'include', // refresh token comes back as an httpOnly cookie
    headers: isForm ? undefined : { 'Content-Type': 'application/json' },
    body: isForm ? body : JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Something went wrong. Please try again.')
  return data
}

export async function loginRequest({ email, password, role }) {
  if (USE_MOCK) {
    await wait(900)
    const u = MOCK_USERS.find((x) => x.email === email.toLowerCase() && x.password === password && x.role === role)
    if (!u) throw new Error('Invalid email, password or role. Check the selected role tab.')
    return { accessToken: 'mock-access-token', user: { name: u.name, email: u.email, role: u.role, hostel: u.hostel } }
  }
  return request('/auth/login', { email, password, role })
}

export async function registerRequest(values) {
  if (USE_MOCK) {
    await wait(1200)
    if (values.email.toLowerCase().endsWith('@taken.com')) throw new Error('An account with this email already exists.')
    return { status: 'pending_verification' }
  }
  // Owner ID document is sent as multipart so the server can store it privately.
  const form = new FormData()
  Object.entries(values).forEach(([k, v]) => {
    if (k === 'idDocument') {
      if (v?.[0]) form.append('idDocument', v[0])
    } else if (v !== undefined && v !== null && v !== '') form.append(k, v)
  })
  return request('/auth/register', form, true)
}

export async function forgotRequest({ email }) {
  if (USE_MOCK) {
    await wait(800)
    return { ok: true }
  }
  return request('/auth/forgot-password', { email })
}
