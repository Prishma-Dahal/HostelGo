import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  AlertCircle, ArrowLeft, ArrowRight, BedDouble, Building2, Calendar, Check, CheckCircle2, FileText, Hash,
  KeyRound, Lock, Mail, MapPin, Phone, ShieldCheck, UploadCloud, User, Users,
} from 'lucide-react'
import AuthLayout from '../components/AuthLayout.jsx'
import Field from '../components/Field.jsx'
import Button from '../components/Button.jsx'
import Alert from '../components/Alert.jsx'
import PasswordStrength from '../components/PasswordStrength.jsx'
import { getAge, registerSchema, stepFields } from '../lib/validation.js'
import { registerRequest } from '../api/auth.js'

const STEPS = ['Account', 'Hostel', 'Review']

function Stepper({ step }) {
  return (
    <ol className="mb-7 flex items-center">
      {STEPS.map((label, i) => {
        const done = i < step
        const active = i === step
        return (
          <li key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-2.5">
              <span className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold transition ${
                done ? 'bg-emerald-500 text-white' : active ? 'bg-brand-600 text-white ring-4 ring-brand-100' : 'bg-slate-100 text-slate-400'}`}>
                {done ? <Check size={15} /> : i + 1}
              </span>
              <span className={`hidden text-sm font-semibold sm:block ${active ? 'text-ink' : 'text-slate-400'}`}>{label}</span>
            </div>
            {i < STEPS.length - 1 && <span className={`mx-3 h-0.5 flex-1 rounded ${done ? 'bg-emerald-400' : 'bg-slate-100'}`} />}
          </li>
        )
      })}
    </ol>
  )
}

function RoleCard({ active, icon: Icon, title, text, onClick }) {
  return (
    <button type="button" onClick={onClick}
      className={`relative rounded-2xl border-2 p-4 text-left transition ${active ? 'border-brand-600 bg-brand-50/60' : 'border-slate-200 hover:border-brand-200'}`}>
      {active && <CheckCircle2 size={18} className="absolute right-3 top-3 text-brand-600" />}
      <span className={`grid h-10 w-10 place-items-center rounded-xl ${active ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-500'}`}><Icon size={20} /></span>
      <p className="mt-3 text-sm font-bold">{title}</p>
      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{text}</p>
    </button>
  )
}

export default function Register() {
  const [params] = useSearchParams()
  const startRole = params.get('role') === 'warden' ? 'warden' : 'owner'
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register, handleSubmit, watch, setValue, trigger, formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: {
      role: startRole, fullName: '', email: '', phone: '', dob: '', password: '', confirmPassword: '',
      guardianName: '', guardianPhone: '', hostelName: '', address: '', registrationNo: '', totalBeds: '',
      inviteCode: '', acceptTerms: false, consentId: false,
    },
  })
  const v = watch()
  const isOwner = v.role === 'owner'
  const age = getAge(v.dob)
  const isMinor = age !== null && age < 18
  const file = v.idDocument?.[0]

  const next = async () => {
    const ok = await trigger(stepFields(v.role)[step])
    if (ok) setStep((s) => s + 1)
  }

  const onSubmit = async (values) => {
    setServerError('')
    try {
      await registerRequest(values)
      setDone(true)
    } catch (e) {
      setServerError(e.message)
    }
  }

  /* ---------- success screen ---------- */
  if (done) {
    return (
      <AuthLayout>
        <div className="text-center">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-emerald-50 text-emerald-600"><CheckCircle2 size={40} /></span>
          <h2 className="mt-6 font-display text-3xl font-extrabold">Request submitted</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
            {isOwner
              ? 'Your hostel is now waiting for admin verification. We will email you once your ID and registration details are checked.'
              : 'Your owner will confirm your invite code. You can sign in once your account is approved.'}
          </p>
          <ol className="mx-auto mt-6 max-w-sm space-y-2.5 text-left text-sm">
            {[isOwner ? 'Admin reviews your documents' : 'Owner approves your request', 'You receive an email confirmation', 'Sign in and start managing your hostel'].map((t, i) => (
              <li key={t} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">{i + 1}</span>{t}
              </li>
            ))}
          </ol>
          <Link to="/login" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700">
            Go to sign in <ArrowRight size={17} />
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout wide>
      <h2 className="font-display text-3xl font-extrabold tracking-tight">Create your account</h2>
      <p className="mt-1.5 mb-6 text-sm text-slate-500">
        {isOwner ? 'Register your hostel and start receiving verified bookings.' : 'Join your hostel as a warden using the invite code from your owner.'}
      </p>
      <Stepper step={step} />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {serverError && <div className="mb-4"><Alert type="error">{serverError}</Alert></div>}

        {/* ---------------- STEP 1: account ---------------- */}
        {step === 0 && (
          <div className="space-y-4 animate-rise">
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-700">I am a</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <RoleCard active={isOwner} icon={Building2} title="Hostel owner" text="List your hostel, manage beds and approve bookings." onClick={() => setValue('role', 'owner')} />
                <RoleCard active={!isOwner} icon={KeyRound} title="Warden" text="Run daily vacancy, visits and complaints for one hostel." onClick={() => setValue('role', 'warden')} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field className="sm:col-span-2" label="Full name" icon={User} placeholder="As on your citizenship card" error={errors.fullName?.message} {...register('fullName')} />
              <Field label="Email" icon={Mail} type="email" placeholder="you@example.com" autoComplete="email" error={errors.email?.message} {...register('email')} />
              <Field label="Mobile number" icon={Phone} inputMode="numeric" maxLength={10} placeholder="98XXXXXXXX" error={errors.phone?.message} {...register('phone')} />
              <Field className="sm:col-span-2" label="Date of birth" icon={Calendar} type="date" max={new Date().toISOString().split('T')[0]}
                hint={age !== null && age >= 0 ? `You are ${age} years old.` : undefined} error={errors.dob?.message} {...register('dob')} />
            </div>

            {/* Minor flow: guardian details are required (supervisor feedback) */}
            {isMinor && (
              <div className="animate-rise space-y-4 rounded-2xl bg-amber-50/70 p-4 ring-1 ring-amber-200">
                <p className="flex items-start gap-2 text-sm font-medium text-amber-800">
                  <Users size={18} className="mt-0.5 shrink-0" /> You are under 18, so we need a parent or guardian contact for safety.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Guardian name" icon={User} placeholder="Parent or guardian" error={errors.guardianName?.message} {...register('guardianName')} />
                  <Field label="Guardian mobile" icon={Phone} inputMode="numeric" maxLength={10} placeholder="98XXXXXXXX" error={errors.guardianPhone?.message} {...register('guardianPhone')} />
                </div>
              </div>
            )}

            <div>
              <Field label="Password" icon={Lock} type="password" placeholder="Create a strong password" autoComplete="new-password" error={errors.password?.message} {...register('password')} />
              <PasswordStrength value={v.password} />
            </div>
            <Field label="Confirm password" icon={Lock} type="password" placeholder="Re-enter your password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
          </div>
        )}

        {/* ---------------- STEP 2: hostel / invite ---------------- */}
        {step === 1 && (
          <div className="space-y-4 animate-rise">
            {isOwner ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field className="sm:col-span-2" label="Hostel name" icon={BedDouble} placeholder="e.g. Sunrise Boys Hostel" error={errors.hostelName?.message} {...register('hostelName')} />
                  <Field className="sm:col-span-2" label="Hostel address" icon={MapPin} placeholder="Tole, municipality, district" error={errors.address?.message} {...register('address')} />
                  <Field label="Registration / PAN number" icon={Hash} placeholder="Municipality registration" error={errors.registrationNo?.message} {...register('registrationNo')} />
                  <Field label="Total beds" icon={BedDouble} type="number" min={1} max={500} placeholder="e.g. 40" error={errors.totalBeds?.message} {...register('totalBeds')} />
                </div>

                {/* ID upload */}
                <div>
                  <p className="mb-1.5 text-sm font-semibold text-slate-700">Identity document</p>
                  <label className={`flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
                    errors.idDocument ? 'border-red-300 bg-red-50/40' : file ? 'border-emerald-300 bg-emerald-50/50' : 'border-slate-200 bg-slate-50/60 hover:border-brand-300 hover:bg-brand-50/40'}`}>
                    {file ? <FileText size={28} className="text-emerald-600" /> : <UploadCloud size={28} className="text-brand-600" />}
                    <span className="mt-2 text-sm font-semibold">{file ? file.name : 'Click to upload citizenship card or passport'}</span>
                    <span className="mt-0.5 text-xs text-slate-500">{file ? `${(file.size / 1024).toFixed(0)} KB` : 'JPG, PNG or PDF, up to 5 MB'}</span>
                    <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="hidden" {...register('idDocument')} />
                  </label>
                  {errors.idDocument && <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"><AlertCircle size={13} />{errors.idDocument.message}</p>}
                  <div className="mt-3 flex items-start gap-2.5 rounded-xl bg-brand-50/70 p-3.5 text-xs leading-relaxed text-brand-800 ring-1 ring-brand-100">
                    <ShieldCheck size={17} className="mt-0.5 shrink-0" />
                    Your document is stored in private storage, opened only through short-lived signed links, and every access by an admin is logged. It is never shown to students.
                  </div>
                  <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-sm text-slate-600">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 rounded accent-brand-600" {...register('consentId')} />
                    I consent to Hostel Sewa using this document only to verify my identity.
                  </label>
                  {errors.consentId && <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"><AlertCircle size={13} />{errors.consentId.message}</p>}
                </div>
              </>
            ) : (
              <>
                <Field label="Hostel invite code" icon={KeyRound} placeholder="e.g. SUN4K29" maxLength={10} className="uppercase"
                  hint="Ask the hostel owner for the code in their dashboard. It links you to one hostel only." error={errors.inviteCode?.message} {...register('inviteCode')} />
                <Alert type="info">Wardens can update vacancy, run visit slots and handle complaints. They cannot change prices or see owner documents.</Alert>
              </>
            )}
          </div>
        )}

        {/* ---------------- STEP 3: review ---------------- */}
        {step === 2 && (
          <div className="space-y-4 animate-rise">
            <dl className="divide-y divide-slate-100 rounded-2xl bg-slate-50 px-5 py-1 text-sm ring-1 ring-slate-100">
              {[
                ['Role', isOwner ? 'Hostel owner' : 'Warden'],
                ['Name', v.fullName], ['Email', v.email], ['Mobile', v.phone],
                ...(isMinor ? [['Guardian', `${v.guardianName} (${v.guardianPhone})`]] : []),
                ...(isOwner ? [['Hostel', v.hostelName], ['Address', v.address], ['Registration', v.registrationNo], ['Beds', v.totalBeds], ['ID document', file?.name || '-']] : [['Invite code', (v.inviteCode || '').toUpperCase()]]),
              ].map(([k, val]) => (
                <div key={k} className="flex justify-between gap-6 py-3"><dt className="text-slate-500">{k}</dt><dd className="text-right font-semibold">{val}</dd></div>
              ))}
            </dl>
            <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-600">
              <input type="checkbox" className="mt-0.5 h-4 w-4 rounded accent-brand-600" {...register('acceptTerms')} />
              <span>I agree to the <a href="#" className="font-semibold text-brand-600">Terms of Use</a> and <a href="#" className="font-semibold text-brand-600">Privacy Policy</a>, and confirm the details above are true.</span>
            </label>
            {errors.acceptTerms && <p className="flex items-center gap-1 text-xs font-medium text-red-600"><AlertCircle size={13} />{errors.acceptTerms.message}</p>}
          </div>
        )}

        {/* ---------------- buttons ---------------- */}
        <div className="mt-7 flex items-center gap-3">
          {step > 0 && <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)}><ArrowLeft size={17} /> Back</Button>}
          {step < 2 ? (
            <Button type="button" onClick={next} className="flex-1">Continue <ArrowRight size={17} /></Button>
          ) : (
            <Button type="submit" loading={isSubmitting} className="flex-1">{isSubmitting ? 'Submitting…' : 'Submit for verification'}</Button>
          )}
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account? <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">Sign in</Link>
      </p>
    </AuthLayout>
  )
}
