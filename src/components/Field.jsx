import { forwardRef, useState } from 'react'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'

// Generic labelled input with icon, hint and error message.
const Field = forwardRef(function Field({ label, icon: Icon, error, hint, type = 'text', className = '', ...props }, ref) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  return (
    <div className={className}>
      {label && <label className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</label>}
      <div className="relative">
        {Icon && <Icon size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />}
        <input
          ref={ref}
          type={isPassword && show ? 'text' : type}
          aria-invalid={!!error}
          className={`w-full rounded-xl border bg-slate-50/70 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400
            focus:bg-white focus:ring-4 ${Icon ? 'pl-11' : 'pl-4'} ${isPassword ? 'pr-11' : 'pr-4'}
            ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-slate-200 focus:border-brand-500 focus:ring-brand-100'}`}
          {...props}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error ? (
        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"><AlertCircle size={13} />{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  )
})

export default Field
