import { Search, X } from 'lucide-react'
import { TaskFilters, User, PRIORITY_LABELS, STATUS_LABELS } from '../types'

interface FilterBarProps {
  filters: TaskFilters
  onChange: (filters: TaskFilters) => void
  members: User[]
}

const emptyFilters: TaskFilters = {
  search: '',
  status: 'all',
  priority: 'all',
  assigneeId: 'all',
  dueFrom: '',
  dueTo: '',
}

export function FilterBar({ filters, onChange, members }: FilterBarProps) {
  const isActive =
    filters.search || filters.status !== 'all' || filters.priority !== 'all' || filters.assigneeId !== 'all' || filters.dueFrom || filters.dueTo

  function update<K extends keyof TaskFilters>(key: K, value: TaskFilters[K]) {
    onChange({ ...filters, [key]: value })
  }

  return (
    <div className="card mb-5 flex flex-wrap items-end gap-3 p-3.5">
      <div className="min-w-[200px] flex-1">
        <label className="label">جستجوی تسک</label>
        <div className="relative">
          <Search size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-mist-500" />
          <input
            className="input pe-9"
            placeholder="عنوان تسک را جستجو کنید..."
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
          />
        </div>
      </div>

      <div className="w-36">
        <label className="label">وضعیت</label>
        <select className="input" value={filters.status} onChange={(e) => update('status', e.target.value as TaskFilters['status'])}>
          <option value="all">همه</option>
          {(Object.keys(STATUS_LABELS) as (keyof typeof STATUS_LABELS)[]).map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>

      <div className="w-32">
        <label className="label">اولویت</label>
        <select className="input" value={filters.priority} onChange={(e) => update('priority', e.target.value as TaskFilters['priority'])}>
          <option value="all">همه</option>
          {(Object.keys(PRIORITY_LABELS) as (keyof typeof PRIORITY_LABELS)[]).map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABELS[p]}
            </option>
          ))}
        </select>
      </div>

      <div className="w-40">
        <label className="label">مسئول</label>
        <select className="input" value={filters.assigneeId} onChange={(e) => update('assigneeId', e.target.value)}>
          <option value="all">همه</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      <div className="w-36">
        <label className="label">سررسید از</label>
        <input type="date" className="input" value={filters.dueFrom} onChange={(e) => update('dueFrom', e.target.value)} />
      </div>
      <div className="w-36">
        <label className="label">سررسید تا</label>
        <input type="date" className="input" value={filters.dueTo} onChange={(e) => update('dueTo', e.target.value)} />
      </div>

      {isActive && (
        <button className="btn-ghost h-9" onClick={() => onChange(emptyFilters)}>
          <X size={14} />
          پاک کردن فیلترها
        </button>
      )}
    </div>
  )
}

export { emptyFilters }
