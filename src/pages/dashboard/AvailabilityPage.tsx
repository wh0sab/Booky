import { useEffect, useState } from 'react'
import { DAY_KEYS, DAY_LABELS } from '../../constants/business'
import { useSessionStore } from '../../store/sessionStore'
import type { DayKey, WeeklyAvailability } from '../../types/session'

export function AvailabilityPage() {
  const availability = useSessionStore((s) => s.availability)
  const updateAvailability = useSessionStore((s) => s.updateAvailability)
  const [draft, setDraft] = useState<WeeklyAvailability>(() =>
    structuredClone(availability),
  )
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setDraft(structuredClone(availability))
  }, [availability])

  function patchDay(day: DayKey, patch: Partial<(typeof draft)[DayKey]>) {
    setDraft((prev) => ({
      ...prev,
      [day]: { ...prev[day], ...patch },
    }))
    setSaved(false)
  }

  function onSave() {
    updateAvailability(structuredClone(draft))
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Availability
          </h1>
          <p className="mt-1 font-sans text-[15px] font-medium text-muted">
            Set the hours clients can book each day of the week.
          </p>
        </div>
        <button
          type="button"
          onClick={onSave}
          className="rounded-[10px] bg-teal px-4 py-2.5 font-sans text-[15px] font-semibold text-paper transition-colors hover:bg-teal-deep"
        >
          {saved ? 'Saved' : 'Save hours'}
        </button>
      </div>

      <ul className="divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-paper">
        {DAY_KEYS.map((day) => {
          const row = draft[day]
          return (
            <li
              key={day}
              className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
            >
              <div className="flex min-w-[8rem] items-center gap-3">
                <p className="font-sans text-[15px] font-semibold text-ink">
                  {DAY_LABELS[day]}
                </p>
                <label className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-muted">
                  <input
                    type="checkbox"
                    checked={row.closed}
                    onChange={(e) =>
                      patchDay(day, { closed: e.target.checked })
                    }
                    className="size-4 rounded border-line accent-teal"
                  />
                  Closed
                </label>
              </div>

              {row.closed ? (
                <p className="font-sans text-sm font-medium text-muted">
                  Not bookable
                </p>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-2 font-sans text-sm font-semibold text-muted">
                    Open
                    <input
                      type="time"
                      value={row.open}
                      onChange={(e) => patchDay(day, { open: e.target.value })}
                      className="rounded-[10px] border border-line bg-paper px-3 py-2 font-digits text-sm text-ink"
                    />
                  </label>
                  <label className="flex items-center gap-2 font-sans text-sm font-semibold text-muted">
                    Close
                    <input
                      type="time"
                      value={row.close}
                      onChange={(e) => patchDay(day, { close: e.target.value })}
                      className="rounded-[10px] border border-line bg-paper px-3 py-2 font-digits text-sm text-ink"
                    />
                  </label>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
