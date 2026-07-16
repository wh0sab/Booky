import { useState } from 'react'
import type { FormEvent } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { EmptyState } from '../../components/EmptyState'
import { useSessionStore } from '../../store/sessionStore'
import type { Service } from '../../types/session'

type FormState = {
  name: string
  durationMinutes: string
  price: string
}

type FormErrors = {
  name?: string
  durationMinutes?: string
  price?: string
}

const EMPTY_FORM: FormState = {
  name: '',
  durationMinutes: '30',
  price: '0',
}

export function ServicesPage() {
  const services = useSessionStore((s) => s.services)
  const addService = useSessionStore((s) => s.addService)
  const updateService = useSessionStore((s) => s.updateService)
  const removeService = useSessionStore((s) => s.removeService)

  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {}
    if (!values.name.trim()) next.name = 'Name is required'

    const duration = Number(values.durationMinutes)
    if (!Number.isFinite(duration) || duration <= 0) {
      next.durationMinutes = 'Duration must be greater than 0'
    }

    const price = Number(values.price)
    if (!Number.isFinite(price) || price < 0) {
      next.price = 'Price must be 0 or more'
    }

    return next
  }

  function startCreate() {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setErrors({})
    setShowForm(true)
  }

  function startEdit(service: Service) {
    setEditingId(service.id)
    setForm({
      name: service.name,
      durationMinutes: String(service.durationMinutes),
      price: String(service.price),
    })
    setErrors({})
    setShowForm(true)
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const payload = {
      name: form.name.trim(),
      durationMinutes: Number(form.durationMinutes),
      price: Number(form.price),
    }

    if (editingId) {
      updateService(editingId, payload)
    } else {
      addService(payload)
    }

    setShowForm(false)
    setEditingId(null)
    setForm(EMPTY_FORM)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Services
          </h1>
          <p className="mt-1 font-sans text-[15px] font-medium text-muted">
            What clients can book on your public page.
          </p>
        </div>
        <button
          type="button"
          onClick={startCreate}
          className="rounded-[10px] bg-teal px-4 py-2.5 font-sans text-[15px] font-semibold text-paper transition-colors hover:bg-teal-deep"
        >
          Add service
        </button>
      </div>

      {showForm ? (
        <form
          onSubmit={onSubmit}
          noValidate
          className="rounded-[14px] border border-line bg-paper p-5 sm:p-6"
        >
          <h2 className="font-display text-xl font-semibold text-ink">
            {editingId ? 'Edit service' : 'New service'}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <label
                htmlFor="service-name"
                className="mb-1.5 block font-sans text-sm font-semibold text-ink"
              >
                Name
              </label>
              <input
                id="service-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full rounded-[10px] border border-line px-3.5 py-2.5 font-sans text-[15px]"
                placeholder="Haircut"
              />
              {errors.name ? (
                <p className="mt-1.5 text-sm font-medium text-danger">{errors.name}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="duration"
                className="mb-1.5 block font-sans text-sm font-semibold text-ink"
              >
                Duration (minutes)
              </label>
              <input
                id="duration"
                type="number"
                min={1}
                value={form.durationMinutes}
                onChange={(e) =>
                  setForm((f) => ({ ...f, durationMinutes: e.target.value }))
                }
                className="w-full rounded-[10px] border border-line px-3.5 py-2.5 font-digits text-[15px]"
              />
              {errors.durationMinutes ? (
                <p className="mt-1.5 text-sm font-medium text-danger">
                  {errors.durationMinutes}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="price"
                className="mb-1.5 block font-sans text-sm font-semibold text-ink"
              >
                Price (MAD)
              </label>
              <input
                id="price"
                type="number"
                min={0}
                step={1}
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                className="w-full rounded-[10px] border border-line px-3.5 py-2.5 font-digits text-[15px]"
              />
              {errors.price ? (
                <p className="mt-1.5 text-sm font-medium text-danger">{errors.price}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-[10px] bg-teal px-4 py-2.5 font-sans text-[15px] font-semibold text-paper hover:bg-teal-deep"
            >
              {editingId ? 'Save changes' : 'Add service'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingId(null)
              }}
              className="rounded-[10px] px-4 py-2.5 font-sans text-[15px] font-semibold text-muted hover:bg-paper-dim hover:text-ink"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      {services.length === 0 && !showForm ? (
        <EmptyState
          title="No services yet"
          description="Add at least one service so clients can book on your public page."
          actionLabel="Add service"
          onAction={startCreate}
        />
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-paper">
          {services.map((service) => (
            <li
              key={service.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5"
            >
              <div>
                <p className="font-sans text-[15px] font-semibold text-ink">
                  {service.name}
                </p>
                <p className="mt-0.5 font-sans text-sm font-medium text-muted">
                  <span className="font-digits">{service.durationMinutes}</span> min ·{' '}
                  <span className="font-digits">{service.price}</span> MAD
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(service)}
                  className="inline-flex items-center gap-1.5 rounded-[10px] border border-line px-3 py-2 font-sans text-sm font-semibold text-ink hover:bg-paper-dim"
                >
                  <Pencil size={14} aria-hidden="true" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => removeService(service.id)}
                  className="inline-flex items-center gap-1.5 rounded-[10px] border border-danger/20 bg-danger-pale px-3 py-2 font-sans text-sm font-semibold text-danger hover:bg-danger hover:text-paper"
                >
                  <Trash2 size={14} aria-hidden="true" />
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
