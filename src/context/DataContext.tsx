import { createContext, ReactNode, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { Project, Task, TaskStatus } from '../types'
import { makeId } from '../utils/id'

interface DataContextValue {
  projects: Project[]
  tasks: Task[]
  addProject: (title: string, description: string, createdBy: string) => Project
  updateProject: (id: string, patch: Partial<Pick<Project, 'title' | 'description'>>) => void
  removeProject: (id: string) => void
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void
  updateTask: (id: string, patch: Partial<Omit<Task, 'id' | 'projectId'>>) => void
  removeTask: (id: string) => void
  setTaskStatus: (id: string, status: TaskStatus) => void
  tasksForProject: (projectId: string) => Task[]
}

const DataContext = createContext<DataContextValue | null>(null)

export function DataProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useLocalStorage<Project[]>('ttm.projects', [])
  const [tasks, setTasks] = useLocalStorage<Task[]>('ttm.tasks', [])

  function addProject(title: string, description: string, createdBy: string) {
    const project: Project = {
      id: makeId(),
      title: title.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
      createdBy,
    }
    setProjects((prev) => [...prev, project])
    return project
  }

  function updateProject(id: string, patch: Partial<Pick<Project, 'title' | 'description'>>) {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }

  function removeProject(id: string) {
    setProjects((prev) => prev.filter((p) => p.id !== id))
    setTasks((prev) => prev.filter((t) => t.projectId !== id))
  }

  function addTask(task: Omit<Task, 'id' | 'createdAt'>) {
    const newTask: Task = { ...task, id: makeId(), createdAt: new Date().toISOString() }
    setTasks((prev) => [...prev, newTask])
  }

  function updateTask(id: string, patch: Partial<Omit<Task, 'id' | 'projectId'>>) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)))
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  function setTaskStatus(id: string, status: TaskStatus) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
  }

  function tasksForProject(projectId: string) {
    return tasks.filter((t) => t.projectId === projectId)
  }

  return (
    <DataContext.Provider
      value={{
        projects,
        tasks,
        addProject,
        updateProject,
        removeProject,
        addTask,
        updateTask,
        removeTask,
        setTaskStatus,
        tasksForProject,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
