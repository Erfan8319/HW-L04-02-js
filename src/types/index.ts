export type UserRole = 'manager' | 'member'

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: UserRole
  createdAt: string
}

export interface Project {
  id: string
  title: string
  description: string
  createdAt: string
  createdBy: string
}

export type TaskStatus = 'todo' | 'in-progress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
  id: string
  projectId: string
  title: string
  description: string
  priority: TaskPriority
  status: TaskStatus
  dueDate: string | null
  assigneeId: string | null
  createdAt: string
}

export interface TaskFilters {
  search: string
  status: TaskStatus | 'all'
  priority: TaskPriority | 'all'
  assigneeId: string | 'all'
  dueFrom: string
  dueTo: string
}

export const STATUS_LABELS: Record<TaskStatus, string> = {
  'todo': 'در انتظار انجام',
  'in-progress': 'در حال انجام',
  'done': 'انجام شده',
}

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'کم',
  medium: 'متوسط',
  high: 'زیاد',
}

export const ROLE_LABELS: Record<UserRole, string> = {
  manager: 'مدیر',
  member: 'عضو عادی',
}
