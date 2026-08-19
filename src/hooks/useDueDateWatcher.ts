import { useEffect } from 'react'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import { isDueSoon, isOverdue } from '../utils/id'

const NOTIFIED_KEY = 'ttm.notifiedTaskDays'

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

function getNotifiedSet(): Set<string> {
  try {
    const raw = window.localStorage.getItem(NOTIFIED_KEY)
    return new Set(raw ? (JSON.parse(raw) as string[]) : [])
  } catch {
    return new Set()
  }
}

function saveNotifiedSet(set: Set<string>) {
  window.localStorage.setItem(NOTIFIED_KEY, JSON.stringify([...set]))
}

/**
 * Periodically checks all tasks for ones that are overdue or due within the
 * next 24 hours, and surfaces a toast reminder — deduped so the same task
 * doesn't re-notify more than once per day.
 */
export function useDueDateWatcher() {
  const { tasks, projects } = useData()
  const { pushToast } = useToast()

  useEffect(() => {
    function check() {
      const notified = getNotifiedSet()
      const day = todayKey()
      let changed = false

      for (const task of tasks) {
        if (task.status === 'done') continue
        const key = `${task.id}::${day}`
        if (notified.has(key)) continue

        const project = projects.find((p) => p.id === task.projectId)
        const projectLabel = project ? project.title : ''

        if (isOverdue(task.dueDate, task.status)) {
          pushToast({
            title: `مهلت تسک «${task.title}» گذشته است`,
            message: projectLabel ? `پروژه: ${projectLabel}` : undefined,
            variant: 'danger',
          })
          notified.add(key)
          changed = true
        } else if (isDueSoon(task.dueDate, task.status, 24)) {
          pushToast({
            title: `تسک «${task.title}» به موعد نزدیک است`,
            message: projectLabel ? `پروژه: ${projectLabel}` : undefined,
            variant: 'warning',
          })
          notified.add(key)
          changed = true
        }
      }

      if (changed) saveNotifiedSet(notified)
    }

    check()
    const interval = window.setInterval(check, 60_000)
    return () => window.clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, projects])
}
