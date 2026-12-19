import { AlertCircle, CheckCircle2, Info } from 'lucide-react'

const tone = {
  error: { cls: 'bg-red-50 text-red-700 ring-red-100', icon: AlertCircle },
  success: { cls: 'bg-emerald-50 text-emerald-700 ring-emerald-100', icon: CheckCircle2 },
  info: { cls: 'bg-brand-50 text-brand-700 ring-brand-100', icon: Info },
}

export default function Alert({ type = 'info', children }) {
  const { cls, icon: Icon } = tone[type]
  return (
    <div role={type === 'error' ? 'alert' : 'status'} className={`flex items-start gap-2.5 rounded-xl p-3.5 text-sm ring-1 ${cls}`}>
      <Icon size={18} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  )
}
