import { useDueDateWatcher } from '../hooks/useDueDateWatcher'

/** Invisible component; only exists to run the due-date watcher hook. */
export function NotificationWatcher() {
  useDueDateWatcher()
  return null
}
