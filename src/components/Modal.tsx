import { ReactNode, useEffect } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  title: string
  onClose: () => void
  children: ReactNode
  width?: string
}

export function Modal({ title, onClose, children, width = 'max-w-md' }: ModalProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-mist-100/40 backdrop-blur-sm" onClick={onClose} />
      <div className={`card relative w-full ${width} max-h-[90vh] overflow-y-auto p-5`}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-mist-100">{title}</h2>
          <button
            onClick={onClose}
            className="rounded p-1 text-mist-400 hover:bg-ink-700 hover:text-mist-100"
            aria-label="بستن"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
