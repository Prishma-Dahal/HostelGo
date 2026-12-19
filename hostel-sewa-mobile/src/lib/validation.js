import { z } from 'zod'

// ---- helpers ----
// Date of birth is typed as DD/MM/YYYY (the input auto-adds the slashes).
export function parseDob(text) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text || '')
  if (!m) return null
  const [, d, mo, y] = m.map(Number)
  const date = new Date(y, mo - 1, d)
  if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) return null
  return date
}
export function getAge(text) {
  const dob = parseDob(text)
  if (!dob) return null
  const now = new Date()
  let age = now.getFullYear() - dob.getFullYear()
  const m = now.getMonth() - dob.getMonth()
  if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--
  return age
}
export function formatDobInput(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 8)
  if (digits.length > 4) return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`
  if (digits.length > 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`
  return digits
}

export const passwordRules = [
  { id: 'len', label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { id: 'upper', label: 'One uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { id: 'lower', label: 'One lowercase letter', test: (p) => /[a-z]/.test(p) },
  { id: 'digit', label: 'One number', test: (p) => /\d/.test(p) },
  { id: 'special', label: 'One special character', test: (p) => /[^A-Za-z0-9]/.test(p) },
]

const phone = z.string().regex(/^9[78]\d{8}$/, 'Enter a valid 10-digit Nepali mobile number')

// ---- login: email OR phone ----
export const loginSchema = z.object({
  identifier: z.string().trim().min(1, 'Enter your email or mobile number').refine(
    (v) => /^9[78]\d{8}$/.test(v) || /^\S+@\S+\.\S+$/.test(v), 'Enter a valid email or 10-digit mobile number'),
  password: z.string().min(1, 'Enter your password'),
})

export const forgotSchema = z.object({
  identifier: loginSchema.shape.identifier,
})

// ---- register ----
export const registerSchema = z.object({
  fullName: z.string().trim().min(3, 'Enter your full name'),
  email: z.string().trim().email('Enter a valid email address'),
  phone,
  password: z.string().refine((p) => passwordRules.every((r) => r.test(p)), 'Password does not meet all the rules'),
  confirmPassword: z.string(),
  dob: z.string(),
  gender: z.enum(['male', 'female', 'other'], { message: 'Choose one option' }),
  college: z.string().trim().min(2, 'Enter your college or workplace'),
  guardianName: z.string().optional(),
  guardianPhone: z.string().optional(),
  acceptTerms: z.boolean(),
}).superRefine((v, ctx) => {
  const add = (path, message) => ctx.addIssue({ code: 'custom', path: [path], message })
  if (v.password !== v.confirmPassword) add('confirmPassword', 'Passwords do not match')
  const dob = parseDob(v.dob)
  const age = getAge(v.dob)
  if (!dob) add('dob', 'Use the format DD/MM/YYYY')
  else if (age < 13 || age > 80) add('dob', 'Enter a valid date of birth')
  // Minor flow (supervisor feedback): under 18 needs a parent or guardian contact.
  if (age !== null && age < 18) {
    if (!v.guardianName || v.guardianName.trim().length < 3) add('guardianName', 'Enter the guardian’s name')
    if (!/^9[78]\d{8}$/.test(v.guardianPhone || '')) add('guardianPhone', 'Enter the guardian’s 10-digit mobile number')
    else if (v.guardianPhone === v.phone) add('guardianPhone', 'Guardian number must be different from yours')
  }
  if (!v.acceptTerms) add('acceptTerms', 'Please accept the terms to continue')
})

// Fields to validate on each step before moving forward
export const stepFields = [
  ['fullName', 'email', 'phone', 'password', 'confirmPassword'],
  ['dob', 'gender', 'college', 'guardianName', 'guardianPhone', 'acceptTerms'],
]
