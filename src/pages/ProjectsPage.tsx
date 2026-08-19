import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectFormModal } from '../components/ProjectFormModal'
import { ConfirmModal } from '../components/ConfirmModal'
import { EmptyStateIllustration } from '../components/illustrations'
import { Project } from '../types'

export function ProjectsPage() {
  const { projects, tasks, addProject, updateProject, removeProject } = useData()
  const { currentUser } = useAuth()
  const { pushToast } = useToast()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const [deleting, setDeleting] = useState<Project | null>(null)

  function handleCreate(title: string, description: string) {
    if (!currentUser) return
    addProject(title, description, currentUser.id)
    pushToast({ title: 'پروژه جدید ایجاد شد', variant: 'success' })
  }

  function handleEdit(title: string, description: string) {
    if (!editing) return
    updateProject(editing.id, { title, description })
    pushToast({ title: 'پروژه به‌روزرسانی شد', variant: 'success' })
    setEditing(null)
  }

  function handleDelete() {
    if (!deleting) return
    removeProject(deleting.id)
    pushToast({ title: 'پروژه و تسک‌های آن حذف شدند', variant: 'info' })
    setDeleting(null)
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-mist-100">پروژه‌ها</h1>
          <p className="mt-1 text-sm text-mist-400">همه پروژه‌های تیم در یک نگاه</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} />
          پروژه جدید
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="card flex flex-col items-center gap-2 p-16 text-center">
          <EmptyStateIllustration variant="projects" />
          <p className="mt-2 text-sm text-mist-300">هنوز پروژه‌ای ایجاد نشده است.</p>
          <button className="btn-secondary mt-2" onClick={() => setShowForm(true)}>
            ایجاد اولین پروژه
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              tasks={tasks.filter((t) => t.projectId === p.id)}
              onEdit={() => setEditing(p)}
              onDelete={() => setDeleting(p)}
            />
          ))}
        </div>
      )}

      {showForm && <ProjectFormModal onSubmit={handleCreate} onClose={() => setShowForm(false)} />}
      {editing && <ProjectFormModal initial={editing} onSubmit={handleEdit} onClose={() => setEditing(null)} />}
      {deleting && (
        <ConfirmModal
          title="حذف پروژه"
          message={`با حذف «${deleting.title}»، تمام تسک‌های این پروژه نیز حذف می‌شوند. این عمل غیرقابل بازگشت است.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  )
}
