import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { useToast, ToastVariant } from '../context/ToastContext'

const variantStyles: Record<ToastVariant, { border: string; icon: JSX.Element; iconWrap: string }> = {
  info: {
    border: 'border-r-4 border-r-sky-500',
    icon: <Info size={18} className="text-sky-400" />,
    iconWrap: 'bg-sky-500/10',
  },
  success: {
    border: 'border-r-4 border-r-emerald-500',
    icon: <CheckCircle2 size={18} className="text-emerald-400" />,
    iconWrap: 'bg-emerald-500/10',
  },
  warning: {
    border: 'border-r-4 border-r-amber-500',
    icon: <AlertTriangle size={18} className="text-amber-400" />,
    iconWrap: 'bg-amber-500/10',
  },
  danger: {
    border: 'border-r-4 border-r-rose-500',
    icon: <XCircle size={18} className="text-rose-400" />,
    iconWrap: 'bg-rose-500/10',
  },
}

export function ToastContainer() {
  const { toasts, dismissToast } = useToast()

  return (
    <div className="fixed left-4 top-4 z-50 flex w-[min(360px,90vw)] flex-col gap-2">
      {toasts.map((t) => {
        const style = variantStyles[t.variant]
        return (
          <div
            key={t.id}
            role="status"
            className={`animate-toast-in flex items-start gap-3 rounded-lg ${style.border} bg-ink-800 p-3 shadow-panel`}
          >
            <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${style.iconWrap}`}>
              {style.icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-mist-100">{t.title}</p>
              {t.message && <p className="mt-0.5 text-xs text-mist-300">{t.message}</p>}
            </div>
            <button
              onClick={() => dismissToast(t.id)}
              className="shrink-0 rounded p-1 text-mist-400 hover:bg-ink-700 hover:text-mist-100"
              aria-label="بستن"
            >
              <X size={14} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
