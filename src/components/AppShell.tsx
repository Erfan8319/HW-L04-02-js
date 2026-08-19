import { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { FolderKanban, LogOut, ShieldCheck, Users } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { ROLE_LABELS } from '../types'

const navItems = [
  { to: '/projects', label: 'پروژه‌ها', icon: FolderKanban },
  { to: '/users', label: 'اعضای تیم', icon: Users },
]

export function AppShell({ children }: { children: ReactNode }) {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-ink-900">
      <aside className="flex w-60 shrink-0 flex-col border-s border-ink-700 bg-ink-950 px-4 py-5">
        <div className="mb-8 flex items-center gap-2 px-1">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-ink-950">
            <ShieldCheck size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-mist-100">نگهبان</span>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-amber-500/10 text-amber-400'
                    : 'text-mist-300 hover:bg-ink-700/50 hover:text-mist-100'
                }`
              }
            >
              <item.icon size={17} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {currentUser && (
          <div className="mt-4 rounded-xl border border-ink-700 bg-ink-900 p-3">
            <p className="truncate text-sm font-medium text-mist-100">{currentUser.name}</p>
            <p className="mt-0.5 text-xs text-mist-400">{ROLE_LABELS[currentUser.role]}</p>
            <button onClick={handleLogout} className="btn-ghost mt-3 w-full !justify-start !px-2 text-rose-400 hover:bg-rose-500/10">
              <LogOut size={15} />
              خروج از حساب
            </button>
          </div>
        )}
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
      </main>
    </div>
  )
}
