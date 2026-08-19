import { Link } from 'react-router-dom'
import { ArrowLeft, CalendarDays, ListChecks, Pencil, Trash2 } from 'lucide-react'
import { Project, Task } from '../types'
import { formatDate } from '../utils/id'

interface ProjectCardProps {
  project: Project
  tasks: Task[]
  onEdit: () => void
  onDelete: () => void
}

export function ProjectCard({ project, tasks, onEdit, onDelete }: ProjectCardProps) {
  const done = tasks.filter((t) => t.status === 'done').length
  const total = tasks.length
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <div className="card group flex flex-col p-5 transition-colors hover:border-ink-600">
      <div className="flex items-start justify-between gap-2">
        <Link to={`/projects/${project.id}`} className="min-w-0 flex-1">
          <h3 className="truncate font-display text-base font-semibold text-mist-100 group-hover:text-amber-400">
            {project.title}
          </h3>
        </Link>
        <div className="flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button onClick={onEdit} className="rounded p-1.5 text-mist-400 hover:bg-ink-700 hover:text-mist-100" aria-label="ویرایش پروژه">
            <Pencil size={14} />
          </button>
          <button onClick={onDelete} className="rounded p-1.5 text-mist-400 hover:bg-rose-500/10 hover:text-rose-400" aria-label="حذف پروژه">
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm text-mist-400">
        {project.description || 'بدون توضیحات'}
      </p>

      <div className="mt-4 flex items-center gap-1.5 text-xs text-mist-500">
        <CalendarDays size={13} />
        {formatDate(project.createdAt)}
      </div>

      <div className="mt-3">
        <div className="mb-1.5 flex items-center justify-between text-xs text-mist-400">
          <span className="flex items-center gap-1">
            <ListChecks size={13} />
            {done} از {total} تسک انجام شده
          </span>
          <span>{pct}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-ink-700">
          <div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <Link
        to={`/projects/${project.id}`}
        className="mt-4 flex items-center justify-center gap-1.5 rounded-lg border border-ink-600 py-2 text-sm font-medium text-mist-200 hover:bg-ink-700"
      >
        مشاهده تسک‌ها
        <ArrowLeft size={14} />
      </Link>
    </div>
  )
}
