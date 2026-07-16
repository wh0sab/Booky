import type { DayKey, WeeklyAvailability } from '../types/session'

export const MOROCCAN_CITIES = [
  'Casablanca',
  'Rabat',
  'Tangier',
  'Marrakech',
  'Fes',
  'Meknes',
  'Agadir',
] as const

export const BUSINESS_CATEGORIES = [
  'Salon',
  'Barber',
  'Nail studio',
  'Gym',
  'Tutor',
  'Clinic',
  'Other',
] as const

export const DAY_KEYS: DayKey[] = [
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat',
  'sun',
]

export const DAY_LABELS: Record<DayKey, string> = {
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
  sun: 'Sunday',
}

export const TIER_LABELS: Record<'silver' | 'gold' | 'platinum', string> = {
  silver: 'Silver',
  gold: 'Gold',
  platinum: 'Platinum',
}

/** Default: Mon–Sat 09:00–18:00, Sunday closed. */
export const DEFAULT_AVAILABILITY: WeeklyAvailability = {
  mon: { open: '09:00', close: '18:00', closed: false },
  tue: { open: '09:00', close: '18:00', closed: false },
  wed: { open: '09:00', close: '18:00', closed: false },
  thu: { open: '09:00', close: '18:00', closed: false },
  fri: { open: '09:00', close: '18:00', closed: false },
  sat: { open: '09:00', close: '18:00', closed: false },
  sun: { open: '09:00', close: '18:00', closed: true },
}
