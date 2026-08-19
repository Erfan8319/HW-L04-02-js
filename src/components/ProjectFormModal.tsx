import { FormEvent, useState } from 'react'
import { Modal } from './Modal'
import { Project } from '../types'

interface ProjectFormModalProps {
  initial?: Project
  onSubmit: (title: string, description: string) => void
  onClose: () => void
}

export function ProjectFormModal({ initial, onSubmit, onClose }: ProjectFormModalProps) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit(title, description)
    onClose()
  }

  return (
    <Modal title={initial ? 'ویرایش پروژه' : 'پروژه جدید'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">عنوان پروژه</label>
          <input
            required
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثال: بازطراحی وب‌سایت"
          />
        </div>
        <div>
          <label className="label">توضیحات</label>
          <textarea
            className="input min-h-24 resize-y"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="توضیح مختصری درباره هدف این پروژه..."
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn-secondary" onClick={onClose}>
            انصراف
          </button>
          <button type="submit" className="btn-primary">
            {initial ? 'ذخیره تغییرات' : 'ایجاد پروژه'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
