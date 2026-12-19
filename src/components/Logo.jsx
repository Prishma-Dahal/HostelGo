import { BedDouble } from 'lucide-react'

export default function Logo({ light = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`grid h-10 w-10 place-items-center rounded-xl ${light ? 'bg-white/15 ring-1 ring-white/30' : 'bg-brand-600'} text-white`}>
        <BedDouble size={22} />
      </span>
      <span className={`font-display text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
        Hostel<span className={light ? 'text-brand-200' : 'text-brand-600'}> Sewa</span>
      </span>
    </div>
  )
}
