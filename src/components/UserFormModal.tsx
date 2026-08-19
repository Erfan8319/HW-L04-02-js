import { FormEvent, useState } from 'react'
import { Modal } from './Modal'
import { User, UserRole } from '../types'

interface UserFormModalProps {
  initial?: User
  onSubmit: (name: string, role: UserRole) => void
  onClose: () => void
}

export function UserFormModal({ initial, onSubmit, onClose }: UserFormModalProps) {
  const [name, setName] = useState(initial?.name ?? '')
  const [role, setRole] = useState<UserRole>(initial?.role ?? 'member')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    onSubmit(name, role)
    onClose()
  }

  return (
    <Modal title={initial ? 'ویرایش عضو تیم' : 'افزودن عضو تیم'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">نام عضو</label>
          <input required className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: علی رضایی" />
        </div>
        <div>
          <label className="label">نقش</label>
          <select className="input" value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
            <option value="member">عضو عادی</option>
            <option value="manager">مدیر</option>
          </select>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn-secondary" onClick={onClose}>
            انصراف
          </button>
          <button type="submit" className="btn-primary">
            {initial ? 'ذخیره تغییرات' : 'افزودن عضو'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
