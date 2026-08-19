import { FormEvent, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { UserRole } from '../types'
import { AuthIllustration, BlobBackdrop } from '../components/illustrations'

export function RegisterPage() {
  const { register, currentUser } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('member')
  const [error, setError] = useState('')

  if (currentUser) return <Navigate to="/projects" replace />

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const result = register(name, email, password, role)
    if (!result.ok) {
      setError(result.error ?? 'خطایی رخ داد.')
      return
    }
    navigate('/projects')
  }

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <div className="relative hidden items-center justify-center overflow-hidden bg-white/60 p-10 lg:flex">
        <BlobBackdrop />
        <div className="relative flex flex-col items-center text-center">
          <AuthIllustration />
          <h2 className="mt-6 font-display text-xl font-bold text-mist-100">به تیم خود بپیوندید</h2>
          <p className="mt-2 max-w-xs text-sm text-mist-300">
            چند ثانیه‌ای حساب بسازید و همین حالا اولین پروژه تیم را شروع کنید.
          </p>
        </div>
      </div>

      <div className="relative flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-6 flex flex-col items-center text-center lg:items-start lg:text-start">
            <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-[0_6px_16px_-4px_rgba(109,90,232,0.5)]">
              <ShieldCheck size={22} strokeWidth={2.5} />
            </span>
            <h1 className="font-display text-2xl font-bold text-mist-100">ساخت حساب کاربری</h1>
            <p className="mt-1 text-sm text-mist-300">به تیم خود بپیوندید</p>
          </div>

          <form onSubmit={handleSubmit} className="card space-y-4 p-6">
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-600">
                {error}
              </div>
            )}
            <div>
              <label className="label">نام و نام خانوادگی</label>
              <input required className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: سارا احمدی" />
            </div>
            <div>
              <label className="label">ایمیل</label>
              <input
                type="email"
                required
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                dir="ltr"
              />
            </div>
            <div>
              <label className="label">رمز عبور</label>
              <input
                type="password"
                required
                minLength={4}
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="حداقل ۴ کاراکتر"
                dir="ltr"
              />
            </div>
            <div>
              <label className="label">نقش</label>
              <select className="input" value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
                <option value="member">عضو عادی</option>
                <option value="manager">مدیر</option>
              </select>
            </div>
            <button type="submit" className="btn-primary w-full">
              ثبت‌نام
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-mist-300 lg:text-start">
            قبلا ثبت‌نام کرده‌اید؟{' '}
            <Link to="/login" className="font-medium text-amber-500 hover:underline">
              وارد شوید
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
