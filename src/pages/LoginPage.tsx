import { FormEvent, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { AuthIllustration, BlobBackdrop } from '../components/illustrations'

export function LoginPage() {
  const { login, currentUser } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (currentUser) return <Navigate to="/projects" replace />

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const result = login(email, password)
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
          <h2 className="mt-6 font-display text-xl font-bold text-mist-100">وظایف تیم را با هم پیش ببرید</h2>
          <p className="mt-2 max-w-xs text-sm text-mist-300">
            پروژه‌ها را بسازید، تسک‌ها را بین اعضا تقسیم کنید و پیشرفت را در یک نگاه ببینید.
          </p>
        </div>
      </div>

      <div className="relative flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-6 flex flex-col items-center text-center lg:items-start lg:text-start">
            <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-[0_6px_16px_-4px_rgba(109,90,232,0.5)]">
              <ShieldCheck size={22} strokeWidth={2.5} />
            </span>
            <h1 className="font-display text-2xl font-bold text-mist-100">ورود به نگهبان</h1>
            <p className="mt-1 text-sm text-mist-300">مدیریت وظایف تیمی، ساده و دقیق</p>
          </div>

          <form onSubmit={handleSubmit} className="card space-y-4 p-6">
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-600">
                {error}
              </div>
            )}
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
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                dir="ltr"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              ورود
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-mist-300 lg:text-start">
            حساب کاربری ندارید؟{' '}
            <Link to="/register" className="font-medium text-amber-500 hover:underline">
              ثبت‌نام کنید
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
