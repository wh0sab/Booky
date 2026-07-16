import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, Users, CalendarCheck2 } from 'lucide-react'
import { EmptyState } from '../../components/EmptyState'
import { StatCard } from '../../components/StatCard'
import { formatDisplayDate, todayKey } from '../../lib/dates'
import { useSessionStore } from '../../store/sessionStore'

export function OverviewPage() {
  const navigate = useNavigate()
  const bookings = useSessionStore((s) => s.bookings)
  const services = useSessionStore((s) => s.services)
  const today = todayKey()

  const stats = useMemo(() => {
    const active = bookings.filter((b) => b.status !== 'Cancelled')
    const todays = active.filter((b) => b.date === today)
    const upcoming = active.filter((b) => b.date > today)
    const clients = new Set(
      active.map((b) => `${b.clientName.trim().toLowerCase()}|${b.clientPhone}`),
    ).size

    return {
      todaysCount: todays.length,
      upcomingCount: upcoming.length,
      clientCount: clients,
      todaysList: [...todays].sort((a, b) => a.time.localeCompare(b.time)),
    }
  }, [bookings, today])

  const serviceName = (id: string) =>
    services.find((s) => s.id === id)?.name ?? 'Service'

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          Overview
        </h1>
        <p className="mt-1 font-sans text-[15px] font-medium text-muted">
          Today&apos;s snapshot from your live bookings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Today's bookings"
          value={stats.todaysCount}
          icon={CalendarCheck2}
        />
        <StatCard
          label="Upcoming"
          value={stats.upcomingCount}
          icon={CalendarDays}
        />
        <StatCard label="Total clients" value={stats.clientCount} icon={Users} />
      </div>

      <section aria-labelledby="today-schedule-heading">
        <h2
          id="today-schedule-heading"
          className="font-display text-xl font-semibold text-ink"
        >
          Today&apos;s schedule
        </h2>
        <p className="mt-1 font-sans text-sm font-medium text-muted">
          {formatDisplayDate(today)}
        </p>

        {stats.todaysList.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No bookings yet"
              description="When clients book through your public page, they'll show up here."
              actionLabel="View booking page"
              onAction={() => {
                const biz = useSessionStore.getState().business
                if (biz) navigate(`/book/${biz.slug}`)
              }}
            />
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-paper">
            {stats.todaysList.map((booking) => (
              <li
                key={booking.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
              >
                <div className="flex items-center gap-4">
                  <span className="font-digits text-base font-semibold text-teal">
                    {booking.time}
                  </span>
                  <div>
                    <p className="font-sans text-[15px] font-semibold text-ink">
                      {booking.clientName}
                    </p>
                    <p className="font-sans text-sm font-medium text-muted">
                      {serviceName(booking.serviceId)} · {booking.status}
                    </p>
                  </div>
                </div>
                <span className="font-sans text-sm font-medium text-muted">
                  {booking.clientPhone}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
