import { z } from 'zod'

export const ROLES = ['owner', 'warden', 'admin']

export const getAge = (dob) => {
  if (!dob) return null
  const d = new Date(dob)
  if (Number.isNaN(d.getTime())) return null
  const now = new Date()
  let age = now.getFullYear() - d.getFullYear()
  const m = now.getMonth() - d.getMonth()
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--
  return age
}

// Password rules are checked live by <PasswordStrength /> and again here.
export const passwordRules = [
  { id: 'len', label: 'At least 8 characters', test: (v) => v.length >= 8 },
  { id: 'upper', label: 'One uppercase letter', test: (v) => /[A-Z]/.test(v) },
  { id: 'lower', label: 'One lowercase letter', test: (v) => /[a-z]/.test(v) },
  { id: 'num', label: 'One number', test: (v) => /\d/.test(v) },
  { id: 'sym', label: 'One special character', test: (v) => /[^A-Za-z0-9]/.test(v) },
]

export const loginSchema = z.object({
  role: z.enum(ROLES),
  email: z.string().min(1, 'Enter your email').email('Enter a valid email address'),
  password: z.string().min(1, 'Enter your password'),
  remember: z.boolean().optional(),
})

const MAX_FILE = 5 * 1024 * 1024
const FILE_TYPES = ['image/jpeg', 'image/png', 'application/pdf']

// One schema for all 3 register steps. Each step only "triggers" its own fields.
export const registerSchema = z
  .object({
    role: z.enum(['owner', 'warden']),
    fullName: z.string().trim().min(3, 'Enter your full name'),
    email: z.string().min(1, 'Enter your email').email('Enter a valid email address'),
    phone: z.string().regex(/^9[78]\d{8}$/, 'Enter a 10-digit Nepali mobile number (98XXXXXXXX)'),
    dob: z.string().min(1, 'Select your date of birth'),
    password: z.string().refine((v) => passwordRules.every((r) => r.test(v)), 'Password does not meet all the rules'),
    confirmPassword: z.string().min(1, 'Confirm your password'),
    guardianName: z.string().optional(),
    guardianPhone: z.string().optional(),
    hostelName: z.string().optional(),
    address: z.string().optional(),
    registrationNo: z.string().optional(),
    totalBeds: z.string().optional(),
    inviteCode: z.string().optional(),
    idDocument: z.any().optional(),
    acceptTerms: z.boolean().optional(),
    consentId: z.boolean().optional(),
  })
  .superRefine((v, ctx) => {
    const add = (path, message) => ctx.addIssue({ code: 'custom', path: [path], message })
    if (v.password !== v.confirmPassword) add('confirmPassword', 'Passwords do not match')
    if (!v.acceptTerms) add('acceptTerms', 'You must accept the terms to continue')

    // Minor vs adult flow (supervisor feedback): under 18 needs a guardian.
    const age = getAge(v.dob)
    if (age !== null && age < 18) {
      if (v.role === 'owner') add('dob', 'Hostel owners must be 18 or older')
      if (!v.guardianName || v.guardianName.trim().length < 3) add('guardianName', 'Enter the guardian\u2019s name')
      if (!/^9[78]\d{8}$/.test(v.guardianPhone || '')) add('guardianPhone', 'Enter the guardian\u2019s 10-digit mobile number')
    }
    if (age !== null && age > 100) add('dob', 'Enter a valid date of birth')

    if (v.role === 'owner') {
      if (!v.hostelName || v.hostelName.trim().length < 3) add('hostelName', 'Enter your hostel name')
      if (!v.address || v.address.trim().length < 5) add('address', 'Enter the hostel address')
      if (!v.registrationNo || v.registrationNo.trim().length < 3) add('registrationNo', 'Enter your registration or PAN number')
      const beds = Number(v.totalBeds)
      if (!Number.isInteger(beds) || beds < 1 || beds > 500) add('totalBeds', 'Enter a number between 1 and 500')
      const file = v.idDocument?.[0]
      if (!file) add('idDocument', 'Upload a citizenship card or passport')
      else if (!FILE_TYPES.includes(file.type)) add('idDocument', 'Only JPG, PNG or PDF files are allowed')
      else if (file.size > MAX_FILE) add('idDocument', 'File must be 5 MB or smaller')
      if (!v.consentId) add('consentId', 'Consent is needed to verify your identity')
    } else {
      if (!/^[A-Za-z0-9]{6,10}$/.test(v.inviteCode || '')) add('inviteCode', 'Enter the 6 to 10 character invite code from your owner')
    }
  })

export const forgotSchema = z.object({
  email: z.string().min(1, 'Enter your email').email('Enter a valid email address'),
})

// Which fields belong to which register step (used with react-hook-form trigger()).
export const stepFields = (role) => [
  ['role', 'fullName', 'email', 'phone', 'dob', 'password', 'confirmPassword', 'guardianName', 'guardianPhone'],
  role === 'owner'
    ? ['hostelName', 'address', 'registrationNo', 'totalBeds', 'idDocument', 'consentId']
    : ['inviteCode'],
  ['acceptTerms'],
]
