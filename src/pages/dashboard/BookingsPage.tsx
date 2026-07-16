import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { EmptyState } from '../../components/EmptyState'
import { formatDisplayDate } from '../../lib/dates'
import { useSessionStore } from '../../store/sessionStore'
import type { BookingStatus } from '../../types/session'

const STATUSES: BookingStatus[] = ['Pending', 'Confirmed', 'Cancelled']

const STATUS_STYLES: Record<BookingStatus, string> = {
  Pending: 'bg-gold-pale text-gold',
  Confirmed: 'bg-green-pale text-green',
  Cancelled: 'bg-danger-pale text-danger',
}

export function BookingsPage() {
  const navigate = useNavigate()
  const bookings = useSessionStore((s) => s.bookings)
  const services = useSessionStore((s) => s.services)
  const updateBookingStatus = useSessionStore((s) => s.updateBookingStatus)

  const sorted = useMemo(
    () =>
      [...bookings].sort((a, b) => {
        const byDate = a.date.localeCompare(b.date)
        if (byDate !== 0) return byDate
        return a.time.localeCompare(b.time)
      }),
    [bookings],
  )

  const serviceName = (id: string) =>
    services.find((s) => s.id === id)?.name ?? 'Unknown service'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          Bookings
        </h1>
        <p className="mt-1 font-sans text-[15px] font-medium text-muted">
          Manage every appointment — sorted by date.
        </p>
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          title="No bookings yet"
          description="Share your public booking link so clients can schedule appointments."
          actionLabel="Open booking page"
          onAction={() => {
            const biz = useSessionStore.getState().business
            if (biz) navigate(`/book/${biz.slug}`)
          }}
        />
      ) : (
        <div className="overflow-hidden rounded-[14px] border border-line bg-paper">
          <ul className="divide-y divide-line">
            {sorted.map((booking) => (
              <li
                key={booking.id}
                className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-digits text-base font-semibold text-teal">
                      {booking.time}
                    </span>
                    <span className="font-sans text-sm font-medium text-muted">
                      {formatDisplayDate(booking.date)}
                    </span>
                    <span
                      className={`rounded-[8px] px-2 py-0.5 font-sans text-xs font-bold ${STATUS_STYLES[booking.status]}`}
                    >
                      {booking.status}
                    </span>
                  </div>
                  <p className="font-sans text-[15px] font-semibold text-ink">
                    {booking.clientName}
                  </p>
                  <p className="font-sans text-sm font-medium text-muted">
                    {booking.clientPhone} · {serviceName(booking.serviceId)}
                  </p>
                </div>

                <label className="flex shrink-0 flex-col gap-1 font-sans text-xs font-semibold text-muted">
                  Status
                  <select
                    value={booking.status}
                    onChange={(e) =>
                      updateBookingStatus(
                        booking.id,
                        e.target.value as BookingStatus,
                      )
                    }
                    className="rounded-[10px] border border-line bg-paper px-3 py-2 font-sans text-sm font-semibold text-ink"
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
