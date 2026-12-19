import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Building2, KeyRound, Lock, Mail, ShieldCheck, Sparkles } from 'lucide-react'
import AuthLayout from '../components/AuthLayout.jsx'
import Field from '../components/Field.jsx'
import Button from '../components/Button.jsx'
import Alert from '../components/Alert.jsx'
import { loginSchema } from '../lib/validation.js'
import { useAuth } from '../context/AuthContext.jsx'

const roles = [
  { id: 'owner', label: 'Owner', icon: Building2, hint: 'Manage your hostel, rooms and bookings.' },
  { id: 'warden', label: 'Warden', icon: KeyRound, hint: 'Handle daily vacancy, visits and complaints.' },
  { id: 'admin', label: 'Admin', icon: ShieldCheck, hint: 'Verify hostels and moderate the platform.' },
]
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')
  const {
    register, handleSubmit, watch, setValue, formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { role: 'owner', email: '', password: '', remember: false },
  })
  const role = watch('role')
  const current = roles.find((r) => r.id === role)

  const onSubmit = async (values) => {
    setServerError('')
    try {
      await login(values)
      navigate('/dashboard')
    } catch (err) {
      setServerError(err.message)
    }
  }

  const fillDemo = () => {
    setValue('email', `${role}@hostelsewa.com`)
    setValue('password', 'Password@123')
  }

  return (
    <AuthLayout>
      <h2 className="font-display text-3xl font-extrabold tracking-tight">Welcome back</h2>
      <p className="mt-1.5 text-sm text-slate-500">Sign in to your Hostel Sewa dashboard.</p>

      {/* Role selector: the same screen serves three roles, the API checks the role too */}
      <div role="tablist" aria-label="Sign in as" className="mt-6 grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1.5">
        {roles.map(({ id, label, icon: Icon }) => (
          <button
            key={id} type="button" role="tab" aria-selected={role === id}
            onClick={() => setValue('role', id)}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
              role === id ? 'bg-white text-brand-700 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>
      <p className="mt-2.5 text-xs text-slate-500">{current.hint}</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
        {serverError && <Alert type="error">{serverError}</Alert>}

        <Field label="Email address" icon={Mail} type="email" placeholder="you@example.com" autoComplete="email"
          error={errors.email?.message} {...register('email')} />
        <Field label="Password" icon={Lock} type="password" placeholder="Enter your password" autoComplete="current-password"
          error={errors.password?.message} {...register('password')} />

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 accent-brand-600" {...register('remember')} />
            Keep me signed in
          </label>
          <Link to="/forgot-password" className="text-sm font-semibold text-brand-600 hover:text-brand-700">Forgot password?</Link>
        </div>

        <Button type="submit" loading={isSubmitting} className="w-full">
          {isSubmitting ? 'Signing in…' : <>Sign in as {current.label} <ArrowRight size={17} /></>}
        </Button>
      </form>

      {USE_MOCK && (
        <button type="button" onClick={fillDemo}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-brand-200 bg-brand-50/60 py-2.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-50">
          <Sparkles size={14} /> Demo mode: fill {current.label} credentials
        </button>
      )}

      <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" /> NEW TO HOSTEL SEWA? <span className="h-px flex-1 bg-slate-200" />
      </div>

      {role === 'admin' ? (
        <p className="rounded-xl bg-slate-50 p-3.5 text-center text-xs text-slate-500 ring-1 ring-slate-100">
          Admin accounts are created by the platform team and cannot be registered here.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <Link to="/register?role=owner" className="rounded-xl border border-slate-200 p-3.5 text-center transition hover:border-brand-200 hover:bg-brand-50/50">
            <p className="text-sm font-semibold">Register my hostel</p>
            <p className="mt-0.5 text-xs text-slate-500">For hostel owners</p>
          </Link>
          <Link to="/register?role=warden" className="rounded-xl border border-slate-200 p-3.5 text-center transition hover:border-brand-200 hover:bg-brand-50/50">
            <p className="text-sm font-semibold">Join as warden</p>
            <p className="mt-0.5 text-xs text-slate-500">Use an invite code</p>
          </Link>
        </div>
      )}

      <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
        <Lock size={12} /> Secure sign-in with short-lived tokens and role-based access
      </p>
    </AuthLayout>
  )
}
