import { FormEvent, useState } from 'react'
import { Modal } from './Modal'
import { Task, TaskPriority, TaskStatus, User, PRIORITY_LABELS, STATUS_LABELS } from '../types'

interface TaskFormModalProps {
  initial?: Task
  members: User[]
  onSubmit: (data: {
    title: string
    description: string
    priority: TaskPriority
    status: TaskStatus
    dueDate: string | null
    assigneeId: string | null
  }) => void
  onClose: () => void
}

export function TaskFormModal({ initial, members, onSubmit, onClose }: TaskFormModalProps) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [priority, setPriority] = useState<TaskPriority>(initial?.priority ?? 'medium')
  const [status, setStatus] = useState<TaskStatus>(initial?.status ?? 'todo')
  const [dueDate, setDueDate] = useState(initial?.dueDate ? initial.dueDate.slice(0, 10) : '')
  const [assigneeId, setAssigneeId] = useState(initial?.assigneeId ?? '')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      assigneeId: assigneeId || null,
    })
    onClose()
  }

  return (
    <Modal title={initial ? 'ویرایش تسک' : 'تسک جدید'} onClose={onClose} width="max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">عنوان تسک</label>
          <input required className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثال: طراحی صفحه ورود" />
        </div>
        <div>
          <label className="label">توضیحات</label>
          <textarea
            className="input min-h-20 resize-y"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="جزئیات این تسک..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">اولویت</label>
            <select className="input" value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}>
              {(Object.keys(PRIORITY_LABELS) as TaskPriority[]).map((p) => (
                <option key={p} value={p}>
                  {PRIORITY_LABELS[p]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">وضعیت</label>
            <select className="input" value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)}>
              {(Object.keys(STATUS_LABELS) as TaskStatus[]).map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">مهلت انجام</label>
            <input type="date" className="input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
          <div>
            <label className="label">مسئول تسک</label>
            <select className="input" value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)}>
              <option value="">تعیین نشده</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn-secondary" onClick={onClose}>
            انصراف
          </button>
          <button type="submit" className="btn-primary">
            {initial ? 'ذخیره تغییرات' : 'افزودن تسک'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
