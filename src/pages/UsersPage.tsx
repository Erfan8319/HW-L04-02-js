import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { UserFormModal } from '../components/UserFormModal'
import { ConfirmModal } from '../components/ConfirmModal'
import { EmptyStateIllustration } from '../components/illustrations'
import { User, UserRole, ROLE_LABELS } from '../types'
import { useToast } from '../context/ToastContext'

export function UsersPage() {
  const { users, addMember, updateUser, removeUser, currentUser } = useAuth()
  const { pushToast } = useToast()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<User | null>(null)
  const [deleting, setDeleting] = useState<User | null>(null)

  function handleAdd(name: string, role: UserRole) {
    addMember(name, role)
    pushToast({ title: 'عضو جدید افزوده شد', variant: 'success' })
  }

  function handleEdit(name: string, role: UserRole) {
    if (!editing) return
    updateUser(editing.id, { name, role })
    pushToast({ title: 'اطلاعات عضو به‌روزرسانی شد', variant: 'success' })
    setEditing(null)
  }

  function handleDelete() {
    if (!deleting) return
    removeUser(deleting.id)
    pushToast({ title: 'عضو حذف شد', variant: 'info' })
    setDeleting(null)
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-mist-100">اعضای تیم</h1>
          <p className="mt-1 text-sm text-mist-400">افزودن، ویرایش و مدیریت نقش اعضای تیم</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} />
          عضو جدید
        </button>
      </div>

      {users.length === 0 ? (
        <div className="card flex flex-col items-center gap-2 p-12 text-center">
          <EmptyStateIllustration variant="users" />
          <p className="mt-2 text-sm text-mist-300">هنوز عضوی در تیم ثبت نشده است.</p>
          <button className="btn-secondary mt-2" onClick={() => setShowForm(true)}>
            افزودن اولین عضو
          </button>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-700 text-start text-xs text-mist-400">
                <th className="px-4 py-3 text-start font-medium">نام</th>
                <th className="px-4 py-3 text-start font-medium">نقش</th>
                <th className="px-4 py-3 text-start font-medium">ایمیل</th>
                <th className="px-4 py-3 text-start font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-ink-700/60 last:border-0 hover:bg-ink-700/20">
                  <td className="px-4 py-3 font-medium text-mist-100">
                    {u.name}
                    {u.id === currentUser?.id && (
                      <span className="ms-2 rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] text-amber-400">شما</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        u.role === 'manager' ? 'bg-amber-500/10 text-amber-400' : 'bg-ink-700 text-mist-300'
                      }`}
                    >
                      {ROLE_LABELS[u.role]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-mist-400" dir="ltr">
                    {u.password ? u.email : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        className="rounded p-1.5 text-mist-400 hover:bg-ink-700 hover:text-mist-100"
                        onClick={() => setEditing(u)}
                        aria-label="ویرایش"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        className="rounded p-1.5 text-mist-400 hover:bg-rose-500/10 hover:text-rose-400"
                        onClick={() => setDeleting(u)}
                        aria-label="حذف"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && <UserFormModal onSubmit={handleAdd} onClose={() => setShowForm(false)} />}
      {editing && <UserFormModal initial={editing} onSubmit={handleEdit} onClose={() => setEditing(null)} />}
      {deleting && (
        <ConfirmModal
          title="حذف عضو تیم"
          message={`آیا از حذف «${deleting.name}» مطمئن هستید؟ تسک‌های اختصاص‌یافته به این فرد بدون مسئول باقی می‌مانند.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  )
}
