import { LogOut, Rocket } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import Button from '../components/Button.jsx'
import { useAuth } from '../context/AuthContext.jsx'

// Placeholder: this is where your real dashboard (rooms, beds, bookings) will be built next.
export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
        <Logo />
        <Button variant="outline" onClick={() => { logout(); navigate('/login') }}><LogOut size={16} /> Sign out</Button>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-16 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Rocket size={30} /></span>
        <h1 className="mt-6 font-display text-3xl font-extrabold">Welcome, {user.name}</h1>
        <p className="mt-2 text-slate-500">
          Signed in as <b className="capitalize text-slate-700">{user.role}</b>{user.hostel ? <> · {user.hostel}</> : null}
        </p>
        <p className="mt-8 rounded-2xl bg-white p-6 text-sm text-slate-500 ring-1 ring-slate-200">
          Login works. Next up: hostel profile, rooms and beds, then booking requests.
        </p>
      </main>
    </div>
  )
}
