import { AlertCircle, CalendarClock, Pencil, Trash2, UserRound } from 'lucide-react'
import { Task, TaskStatus, User, PRIORITY_LABELS, STATUS_LABELS } from '../types'
import { formatDate, isOverdue, isDueSoon } from '../utils/id'

const priorityDot: Record<Task['priority'], string> = {
  low: 'bg-sky-400',
  medium: 'bg-amber-400',
  high: 'bg-rose-500',
}

interface TaskCardProps {
  task: Task
  assignee?: User
  onEdit: () => void
  onDelete: () => void
  onStatusChange: (status: TaskStatus) => void
}

export function TaskCard({ task, assignee, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const overdue = isOverdue(task.dueDate, task.status)
  const dueSoon = isDueSoon(task.dueDate, task.status)

  return (
    <div className="card p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${priorityDot[task.priority]}`} />
          <span className="text-xs text-mist-400">{PRIORITY_LABELS[task.priority]}</span>
        </div>
        <div className="flex gap-0.5">
          <button onClick={onEdit} className="rounded p-1 text-mist-500 hover:bg-ink-700 hover:text-mist-100" aria-label="ویرایش تسک">
            <Pencil size={13} />
          </button>
          <button onClick={onDelete} className="rounded p-1 text-mist-500 hover:bg-rose-500/10 hover:text-rose-400" aria-label="حذف تسک">
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      <h4 className="mt-1.5 text-sm font-medium text-mist-100">{task.title}</h4>
      {task.description && <p className="mt-1 line-clamp-2 text-xs text-mist-400">{task.description}</p>}

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-mist-400">
        {task.dueDate && (
          <span
            className={`flex items-center gap-1 ${
              overdue ? 'text-rose-400' : dueSoon ? 'text-amber-400' : ''
            }`}
          >
            {overdue || dueSoon ? <AlertCircle size={12} /> : <CalendarClock size={12} />}
            {formatDate(task.dueDate)}
          </span>
        )}
        {assignee && (
          <span className="flex items-center gap-1">
            <UserRound size={12} />
            {assignee.name}
          </span>
        )}
      </div>

      <select
        value={task.status}
        onChange={(e) => onStatusChange(e.target.value as TaskStatus)}
        className="input mt-3 !py-1.5 text-xs"
      >
        {(Object.keys(STATUS_LABELS) as TaskStatus[]).map((s) => (
          <option key={s} value={s}>
            {STATUS_LABELS[s]}
          </option>
        ))}
      </select>
    </div>
  )
}
