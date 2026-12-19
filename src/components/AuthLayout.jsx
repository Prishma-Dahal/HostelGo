import { BadgeCheck, Building2, FileSignature, Lock, ShieldCheck, Users } from 'lucide-react'
import Logo from './Logo.jsx'

const features = [
  { icon: BadgeCheck, title: 'Verified listings', text: 'Admin-checked hostels earn a trust badge students can see.' },
  { icon: Building2, title: 'Bed-level vacancy', text: 'Keep rooms, beds and waiting lists accurate in real time.' },
  { icon: FileSignature, title: 'Digital agreements', text: 'Approve a booking and issue a signed agreement in one click.' },
  { icon: Users, title: 'Roles for your team', text: 'Owner, warden and admin each see only what they should.' },
]

export default function AuthLayout({ children, wide = false }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-indigo-500 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-[28rem] w-[28rem] animate-float rounded-full bg-teal-300/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }} />

        <div className="relative"><Logo light /></div>

        <div className="relative max-w-lg">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold ring-1 ring-white/25 backdrop-blur">
            <ShieldCheck size={14} /> Owner, Warden and Admin Portal
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-tight xl:text-5xl">
            Run your hostel with <span className="text-teal-200">trust</span>, not paperwork.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-indigo-100">
            Hostel Sewa connects verified hostels with students across Kathmandu Valley. Manage beds, bookings and reviews from one secure dashboard.
          </p>

          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-sm transition hover:bg-white/15">
                <Icon size={20} className="text-teal-200" />
                <p className="mt-2.5 text-sm font-semibold">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-indigo-100/90">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center gap-2 text-xs text-indigo-100/90">
          <Lock size={14} /> Your data is isolated per hostel. ID documents are stored privately and never shown publicly.
        </div>
      </aside>

      {/* Form side */}
      <main className="flex flex-col items-center justify-center bg-white px-5 py-10 sm:px-10 lg:bg-slate-50">
        <div className="mb-8 lg:hidden"><Logo /></div>
        <div className={`w-full animate-rise ${wide ? 'max-w-xl' : 'max-w-md'}`}>
          <div className="rounded-3xl bg-white p-7 sm:p-9 lg:shadow-xl lg:shadow-indigo-100/60 lg:ring-1 lg:ring-slate-100">{children}</div>
          <div className="mt-6 flex flex-col items-center gap-2 text-xs text-slate-400">
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-brand-600">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-brand-600">Terms of Use</a>
            <span>·</span>
            <a href="#" className="hover:text-brand-600">Help &amp; Support</a>
          </div>
          <p>© {new Date().getFullYear()} Hostel Sewa. All rights reserved.</p>
        </div>
        </div>
      </main>
    </div>
  )
}
