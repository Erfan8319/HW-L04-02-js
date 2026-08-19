import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, Plus } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { FilterBar, emptyFilters } from '../components/FilterBar'
import { TaskCard } from '../components/TaskCard'
import { TaskFormModal } from '../components/TaskFormModal'
import { ConfirmModal } from '../components/ConfirmModal'
import { EmptyStateIllustration } from '../components/illustrations'
import { Task, TaskFilters, TaskStatus, STATUS_LABELS } from '../types'

const columns: TaskStatus[] = ['todo', 'in-progress', 'done']

export function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const { projects, tasksForProject, addTask, updateTask, removeTask, setTaskStatus } = useData()
  const { users } = useAuth()
  const { pushToast } = useToast()

  const [filters, setFilters] = useState<TaskFilters>(emptyFilters)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Task | null>(null)
  const [deleting, setDeleting] = useState<Task | null>(null)

  const project = projects.find((p) => p.id === projectId)
  const allTasks = projectId ? tasksForProject(projectId) : []

  const filteredTasks = useMemo(() => {
    return allTasks.filter((t) => {
      if (filters.search && !t.title.toLowerCase().includes(filters.search.toLowerCase())) return false
      if (filters.status !== 'all' && t.status !== filters.status) return false
      if (filters.priority !== 'all' && t.priority !== filters.priority) return false
      if (filters.assigneeId !== 'all' && t.assigneeId !== filters.assigneeId) return false
      if (filters.dueFrom && (!t.dueDate || t.dueDate < new Date(filters.dueFrom).toISOString())) return false
      if (filters.dueTo && (!t.dueDate || t.dueDate > new Date(filters.dueTo + 'T23:59:59').toISOString())) return false
      return true
    })
  }, [allTasks, filters])

  if (!project) return <Navigate to="/projects" replace />

  function handleCreate(data: Omit<Task, 'id' | 'projectId' | 'createdAt'>) {
    if (!projectId) return
    addTask({ ...data, projectId })
    pushToast({ title: 'تسک جدید افزوده شد', variant: 'success' })
  }

  function handleEdit(data: Omit<Task, 'id' | 'projectId' | 'createdAt'>) {
    if (!editing) return
    updateTask(editing.id, data)
    pushToast({ title: 'تسک به‌روزرسانی شد', variant: 'success' })
    setEditing(null)
  }

  function handleDelete() {
    if (!deleting) return
    removeTask(deleting.id)
    pushToast({ title: 'تسک حذف شد', variant: 'info' })
    setDeleting(null)
  }

  return (
    <div>
      <Link to="/projects" className="mb-4 inline-flex items-center gap-1.5 text-sm text-mist-400 hover:text-mist-100">
        <ArrowRight size={14} />
        بازگشت به پروژه‌ها
      </Link>

      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-bold text-mist-100">{project.title}</h1>
          {project.description && <p className="mt-1.5 max-w-2xl text-sm text-mist-400">{project.description}</p>}
        </div>
        <button className="btn-primary shrink-0" onClick={() => setShowForm(true)}>
          <Plus size={16} />
          تسک جدید
        </button>
      </div>

      <FilterBar filters={filters} onChange={setFilters} members={users} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {columns.map((status) => {
          const columnTasks = filteredTasks.filter((t) => t.status === status)
          return (
            <div key={status} className="rounded-xl bg-ink-800/40 p-3">
              <div className="mb-3 flex items-center justify-between px-1">
                <h3 className="text-sm font-semibold text-mist-200">{STATUS_LABELS[status]}</h3>
                <span className="rounded-full bg-ink-700 px-2 py-0.5 text-xs text-mist-400">{columnTasks.length}</span>
              </div>
              <div className="flex flex-col gap-2.5">
                {columnTasks.length === 0 && (
                  <div className="flex flex-col items-center gap-1 rounded-xl border border-dashed border-ink-600 p-4 text-center">
                    <EmptyStateIllustration variant="tasks" className="h-20 w-20" />
                    <p className="text-xs text-mist-400">تسکی در این وضعیت نیست</p>
                  </div>
                )}
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    assignee={users.find((u) => u.id === task.assigneeId)}
                    onEdit={() => setEditing(task)}
                    onDelete={() => setDeleting(task)}
                    onStatusChange={(s) => setTaskStatus(task.id, s)}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {showForm && <TaskFormModal members={users} onSubmit={handleCreate} onClose={() => setShowForm(false)} />}
      {editing && <TaskFormModal initial={editing} members={users} onSubmit={handleEdit} onClose={() => setEditing(null)} />}
      {deleting && (
        <ConfirmModal
          title="حذف تسک"
          message={`آیا از حذف تسک «${deleting.title}» مطمئن هستید؟`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  )
}
