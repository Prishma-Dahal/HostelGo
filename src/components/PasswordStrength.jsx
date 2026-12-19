import { Check, X } from 'lucide-react'
import { passwordRules } from '../lib/validation.js'

const levels = [
  { label: 'Too weak', bar: 'bg-red-400', text: 'text-red-600' },
  { label: 'Weak', bar: 'bg-orange-400', text: 'text-orange-600' },
  { label: 'Fair', bar: 'bg-amber-400', text: 'text-amber-600' },
  { label: 'Good', bar: 'bg-lime-500', text: 'text-lime-700' },
  { label: 'Strong', bar: 'bg-emerald-500', text: 'text-emerald-700' },
]

export default function PasswordStrength({ value = '' }) {
  if (!value) return null
  const passed = passwordRules.filter((r) => r.test(value)).length
  const lvl = levels[Math.max(0, passed - 1)]
  return (
    <div className="mt-3 rounded-xl bg-slate-50 p-3.5 ring-1 ring-slate-100">
      <div className="flex items-center gap-1.5">
        {passwordRules.map((r, i) => (
          <span key={r.id} className={`h-1.5 flex-1 rounded-full transition-colors ${i < passed ? lvl.bar : 'bg-slate-200'}`} />
        ))}
        <span className={`ml-2 text-xs font-bold ${lvl.text}`}>{lvl.label}</span>
      </div>
      <ul className="mt-2.5 grid grid-cols-1 gap-1 sm:grid-cols-2">
        {passwordRules.map((r) => {
          const ok = r.test(value)
          return (
            <li key={r.id} className={`flex items-center gap-1.5 text-xs ${ok ? 'text-emerald-700' : 'text-slate-500'}`}>
              {ok ? <Check size={13} /> : <X size={13} />} {r.label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
