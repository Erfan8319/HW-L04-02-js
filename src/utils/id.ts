export function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

export function formatDate(iso: string | null): string {
  if (!iso) return '—'
  const d = new Date(iso)
  return new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }).format(d)
}

export function isOverdue(dueDate: string | null, status: string): boolean {
  if (!dueDate || status === 'done') return false
  return new Date(dueDate).getTime() < Date.now()
}

export function isDueSoon(dueDate: string | null, status: string, hoursWindow = 24): boolean {
  if (!dueDate || status === 'done') return false
  const diff = new Date(dueDate).getTime() - Date.now()
  return diff > 0 && diff <= hoursWindow * 60 * 60 * 1000
}
