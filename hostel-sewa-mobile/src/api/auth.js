// Mock mode:  EXPO_PUBLIC_USE_MOCK=true  -> no backend needed (OTP is always 123456).
// Real mode:  EXPO_PUBLIC_USE_MOCK=false -> calls your Express API under EXPO_PUBLIC_API_URL.
const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === 'true'
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api'
export const MOCK_OTP = '123456'

const MOCK_STUDENTS = [
  { email: 'student@hostelsewa.com', phone: '9812345678', password: 'Password@123', name: 'Anisha Rai', college: 'Islington College', isMinor: false },
  { email: 'minor@hostelsewa.com', phone: '9841234567', password: 'Password@123', name: 'Sujan Karki', college: 'Trinity International College', isMinor: true },
]
const wait = (ms = 900) => new Promise((r) => setTimeout(r, ms))

async function request(path, body) {
  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    })
  } catch {
    throw new Error('Cannot reach the server. Check your internet connection.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Something went wrong. Please try again.')
  return data
}

export async function loginRequest({ identifier, password }) {
  if (USE_MOCK) {
    await wait()
    const id = identifier.trim().toLowerCase()
    const u = MOCK_STUDENTS.find((s) => (s.email === id || s.phone === id) && s.password === password)
    if (!u) throw new Error('Incorrect email/mobile or password.')
    return { token: 'mock-access-token', user: { name: u.name, email: u.email, phone: u.phone, college: u.college, isMinor: u.isMinor } }
  }
  return request('/auth/student/login', { identifier, password }) // -> { token, user }
}

// Step 1 of sign-up: create the account and send an OTP to the phone.
export async function registerRequest(values) {
  if (USE_MOCK) {
    await wait()
    if (values.email.toLowerCase().endsWith('@taken.com')) throw new Error('An account with this email already exists.')
    return { pendingId: 'mock-pending' }
  }
  const { confirmPassword, acceptTerms, ...payload } = values
  return request('/auth/student/register', payload) // -> { pendingId }
}

// Step 2 of sign-up: verify the OTP.
export async function verifyOtpRequest({ pendingId, otp, values }) {
  if (USE_MOCK) {
    await wait(700)
    if (otp !== MOCK_OTP) throw new Error('That code is incorrect. Try again.')
    return { token: 'mock-access-token', user: { name: values.fullName, email: values.email, phone: values.phone, college: values.college } }
  }
  return request('/auth/student/verify-otp', { pendingId, otp }) // -> { token, user }
}

export async function resendOtpRequest({ pendingId }) {
  if (USE_MOCK) { await wait(400); return {} }
  return request('/auth/student/resend-otp', { pendingId })
}

export async function forgotRequest({ identifier }) {
  if (USE_MOCK) { await wait(); return {} }
  return request('/auth/student/forgot-password', { identifier })
}
