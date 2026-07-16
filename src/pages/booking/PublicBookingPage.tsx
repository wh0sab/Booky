import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { ZelligeMark } from '../../components/ZelligeMark'
import {
  formatShortDate,
  generateTimeSlots,
  getDayKey,
  getNextDays,
  toDateKey,
} from '../../lib/dates'
import { useSessionStore } from '../../store/sessionStore'
import type { Service } from '../../types/session'

type Step = 'service' | 'datetime' | 'details' | 'confirmed'

export function PublicBookingPage() {
  const { slug } = useParams<{ slug: string }>()
  const business = useSessionStore((s) => s.business)
  const services = useSessionStore((s) => s.services)
  const availability = useSessionStore((s) => s.availability)
  const bookings = useSessionStore((s) => s.bookings)
  const addBooking = useSessionStore((s) => s.addBooking)

  const matched = business && business.slug === slug ? business : null

  const [step, setStep] = useState<Step>('service')
  const [serviceId, setServiceId] = useState<string | null>(null)
  const [dateKey, setDateKey] = useState<string | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [clientName, setClientName] = useState('')
  const [clientPhone, setClientPhone] = useState('')
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})

  const selectedService: Service | undefined = services.find(
    (s) => s.id === serviceId,
  )

  const days = useMemo(() => getNextDays(7), [])

  const slots = useMemo(() => {
    if (!selectedService || !dateKey) return []
    const date = days.find((d) => toDateKey(d) === dateKey)
    if (!date) return []

    const dayKey = getDayKey(date)
    const hours = availability[dayKey]
    if (hours.closed) return []

    const taken = new Set(
      bookings
        .filter((b) => b.date === dateKey && b.status !== 'Cancelled')
        .map((b) => b.time),
    )

    return generateTimeSlots(
      hours.open,
      hours.close,
      selectedService.durationMinutes,
      taken,
    )
  }, [selectedService, dateKey, days, availability, bookings])

  function resetFlow() {
    setStep('service')
    setServiceId(null)
    setDateKey(null)
    setTime(null)
    setClientName('')
    setClientPhone('')
    setErrors({})
  }

  function onConfirm(event: FormEvent) {
    event.preventDefault()
    if (!serviceId || !dateKey || !time) return

    const nextErrors: { name?: string; phone?: string } = {}
    if (!clientName.trim()) nextErrors.name = 'Name is required'
    if (!clientPhone.trim()) nextErrors.phone = 'Phone is required'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    addBooking({
      serviceId,
      clientName,
      clientPhone,
      date: dateKey,
      time,
    })
    setStep('confirmed')
  }

  if (!matched) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-paper px-5">
        <div className="max-w-md text-center">
          <ZelligeMark size={40} className="mx-auto" />
          <h1 className="mt-4 font-display text-2xl font-semibold text-ink">
            Business not found
          </h1>
          <p className="mt-2 font-sans text-[15px] font-medium text-muted">
            This booking link doesn&apos;t match a demo business on this device.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex rounded-[10px] bg-teal px-5 py-2.5 font-sans text-sm font-semibold text-paper hover:bg-teal-deep"
          >
            Back to Booky
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-svh bg-paper">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-5 py-5 sm:px-8">
          <ZelligeMark size={32} />
          <div>
            <h1 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              {matched.name}
            </h1>
            <p className="font-sans text-sm font-medium text-muted">
              {matched.category} · {matched.city}
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 py-8 sm:px-8">
        {services.length === 0 ? (
          <div className="rounded-[14px] border border-dashed border-line bg-paper-dim/50 px-6 py-10 text-center">
            <h2 className="font-display text-xl font-semibold text-ink">
              This business hasn&apos;t added any services yet
            </h2>
            <p className="mt-2 font-sans text-[15px] font-medium text-muted">
              Check back once the owner lists what they offer.
            </p>
          </div>
        ) : step === 'confirmed' ? (
          <ConfirmationCard onReset={resetFlow} businessName={matched.name} />
        ) : (
          <div className="space-y-8">
            {/* Step 1 — Service */}
            <section aria-labelledby="pick-service">
              <h2
                id="pick-service"
                className="font-display text-xl font-semibold text-ink"
              >
                1. Choose a service
              </h2>
              <ul className="mt-4 grid gap-3">
                {services.map((service) => {
                  const active = service.id === serviceId
                  return (
                    <li key={service.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setServiceId(service.id)
                          setDateKey(null)
                          setTime(null)
                          setStep('datetime')
                        }}
                        className={`flex w-full items-center justify-between rounded-[14px] border px-4 py-4 text-left transition-colors ${
                          active
                            ? 'border-teal bg-teal-pale'
                            : 'border-line bg-paper hover:border-teal/40'
                        }`}
                      >
                        <span className="font-sans text-[15px] font-semibold text-ink">
                          {service.name}
                        </span>
                        <span className="font-sans text-sm font-medium text-muted">
                          <span className="font-digits">
                            {service.durationMinutes}
                          </span>{' '}
                          min ·{' '}
                          <span className="font-digits">{service.price}</span>{' '}
                          MAD
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>

            {serviceId ? (
              <section aria-labelledby="pick-date">
                <h2
                  id="pick-date"
                  className="font-display text-xl font-semibold text-ink"
                >
                  2. Pick a day
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {days.map((day) => {
                    const key = toDateKey(day)
                    const dayHours = availability[getDayKey(day)]
                    const closed = dayHours.closed
                    const active = key === dateKey

                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={closed}
                        onClick={() => {
                          setDateKey(key)
                          setTime(null)
                          setStep('datetime')
                        }}
                        className={`rounded-[12px] border px-3 py-3 text-left font-sans text-sm font-semibold transition-colors ${
                          closed
                            ? 'cursor-not-allowed border-line bg-paper-dim text-muted/50'
                            : active
                              ? 'border-teal bg-teal-pale text-teal'
                              : 'border-line bg-paper text-ink hover:border-teal/40'
                        }`}
                      >
                        {formatShortDate(day)}
                        {closed ? (
                          <span className="mt-1 block text-xs font-medium">
                            Closed
                          </span>
                        ) : null}
                      </button>
                    )
                  })}
                </div>
              </section>
            ) : null}

            {serviceId && dateKey ? (
              <section aria-labelledby="pick-time">
                <h2
                  id="pick-time"
                  className="font-display text-xl font-semibold text-ink"
                >
                  3. Choose a time
                </h2>
                {slots.length === 0 ? (
                  <p className="mt-3 font-sans text-[15px] font-medium text-muted">
                    No open slots left for this day. Try another date.
                  </p>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {slots.map((slot) => {
                      const active = slot === time
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setTime(slot)
                            setStep('details')
                          }}
                          className={`rounded-[10px] border px-3.5 py-2 font-digits text-sm font-semibold transition-colors ${
                            active
                              ? 'border-teal bg-teal text-paper'
                              : 'border-line bg-paper text-ink hover:border-teal/40'
                          }`}
                        >
                          {slot}
                        </button>
                      )
                    })}
                  </div>
                )}
              </section>
            ) : null}

            {serviceId && dateKey && time ? (
              <section aria-labelledby="your-details">
                <h2
                  id="your-details"
                  className="font-display text-xl font-semibold text-ink"
                >
                  4. Your details
                </h2>
                <form
                  className="mt-4 space-y-4 rounded-[14px] border border-line bg-paper p-5"
                  onSubmit={onConfirm}
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="client-name"
                      className="mb-1.5 block font-sans text-sm font-semibold text-ink"
                    >
                      Full name
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full rounded-[10px] border border-line px-3.5 py-2.5 font-sans text-[15px]"
                      autoComplete="name"
                    />
                    {errors.name ? (
                      <p className="mt-1.5 text-sm font-medium text-danger">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label
                      htmlFor="client-phone"
                      className="mb-1.5 block font-sans text-sm font-semibold text-ink"
                    >
                      Phone number
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full rounded-[10px] border border-line px-3.5 py-2.5 font-sans text-[15px]"
                      placeholder="06XXXXXXXX"
                      autoComplete="tel"
                    />
                    {errors.phone ? (
                      <p className="mt-1.5 text-sm font-medium text-danger">
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>

                  <p className="font-sans text-sm font-medium text-muted">
                    {selectedService?.name} · {time} · {dateKey}
                  </p>

                  <button
                    type="submit"
                    className="w-full rounded-[10px] bg-teal px-5 py-3 font-sans text-[15px] font-semibold text-paper hover:bg-teal-deep"
                  >
                    Confirm booking
                  </button>
                </form>
              </section>
            ) : null}
          </div>
        )}
      </main>
    </div>
  )
}

function ConfirmationCard({
  onReset,
  businessName,
}: {
  onReset: () => void
  businessName: string
}) {
  return (
    <div className="rounded-[14px] border border-line bg-paper px-6 py-10 text-center shadow-[0_4px_20px_rgba(27,31,39,0.05)] sm:px-10">
      <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-pale text-green">
        <Check size={28} strokeWidth={2.5} aria-hidden="true" />
      </span>
      <h2 className="mt-5 font-display text-3xl font-semibold text-ink">
        You&apos;re booked
      </h2>
      <p className="mt-2 font-sans text-[15px] font-medium text-muted">
        Your appointment at {businessName} is confirmed as pending. You&apos;ll
        get a WhatsApp reminder before your visit.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 rounded-[10px] bg-teal px-5 py-3 font-sans text-[15px] font-semibold text-paper hover:bg-teal-deep"
      >
        Back to booking page
      </button>
    </div>
  )
}
