import type { DayKey } from '../types/session'
import { DAY_KEYS } from '../constants/business'

/** Local calendar date as YYYY-MM-DD. */
export function toDateKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function getDayKey(date: Date): DayKey {
  // JS: 0=Sun … 6=Sat → map to our DayKey array starting Mon
  const jsDay = date.getDay()
  return DAY_KEYS[jsDay === 0 ? 6 : jsDay - 1]
}

export function getNextDays(count: number, from = new Date()): Date[] {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return d
  })
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

export function formatDisplayDate(dateKey: string): string {
  return parseDateKey(dateKey).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export function minutesFromTime(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function timeFromMinutes(total: number): string {
  const h = Math.floor(total / 60)
  const m = total % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

/**
 * Generate bookable start times from open→close, stepped by service duration.
 * Last slot must finish by close.
 */
export function generateTimeSlots(
  open: string,
  close: string,
  durationMinutes: number,
  takenTimes: Set<string> = new Set(),
): string[] {
  if (durationMinutes <= 0) return []

  const start = minutesFromTime(open)
  const end = minutesFromTime(close)
  const slots: string[] = []

  for (let t = start; t + durationMinutes <= end; t += durationMinutes) {
    const label = timeFromMinutes(t)
    if (!takenTimes.has(label)) {
      slots.push(label)
    }
  }

  return slots
}

export function todayKey(): string {
  return toDateKey(new Date())
}
