import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, MailCheck, Mail } from 'lucide-react'
import AuthLayout from '../components/AuthLayout.jsx'
import Field from '../components/Field.jsx'
import Button from '../components/Button.jsx'
import Alert from '../components/Alert.jsx'
import { forgotSchema } from '../lib/validation.js'
import { forgotRequest } from '../api/auth.js'

export default function ForgotPassword() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const { register, handleSubmit, getValues, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(forgotSchema) })

  const onSubmit = async (values) => {
    setError('')
    try {
      await forgotRequest(values)
      setSent(true)
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <AuthLayout>
      {sent ? (
        <div className="text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50 text-emerald-600"><MailCheck size={30} /></span>
          <h2 className="mt-5 font-display text-2xl font-extrabold">Check your inbox</h2>
          <p className="mt-2 text-sm text-slate-500">
            If an account exists for <b className="text-slate-700">{getValues('email')}</b>, a reset link is on its way.
          </p>
          <Link to="/login" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600"><ArrowLeft size={16} /> Back to sign in</Link>
        </div>
      ) : (
        <>
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Reset your password</h2>
          <p className="mt-1.5 text-sm text-slate-500">Enter your email and we will send you a reset link.</p>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
            {error && <Alert type="error">{error}</Alert>}
            <Field label="Email address" icon={Mail} type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
            <Button type="submit" loading={isSubmitting} className="w-full">Send reset link</Button>
          </form>
          <Link to="/login" className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-600"><ArrowLeft size={16} /> Back to sign in</Link>
        </>
      )}
    </AuthLayout>
  )
}
