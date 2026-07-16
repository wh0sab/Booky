export type TierId = 'silver' | 'gold' | 'platinum'

export type BusinessCategory =
  | 'Salon'
  | 'Barber'
  | 'Nail studio'
  | 'Gym'
  | 'Tutor'
  | 'Clinic'
  | 'Other'

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

export type DayAvailability = {
  open: string
  close: string
  closed: boolean
}

export type WeeklyAvailability = Record<DayKey, DayAvailability>

export type Business = {
  id: string
  name: string
  slug: string
  city: string
  category: BusinessCategory
  tier: TierId
}

export type Service = {
  id: string
  name: string
  durationMinutes: number
  price: number
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled'

export type Booking = {
  id: string
  serviceId: string
  clientName: string
  clientPhone: string
  date: string
  time: string
  status: BookingStatus
}

export type CreateBusinessInput = {
  name: string
  city: string
  category: BusinessCategory
  tier: TierId
}

export type AddServiceInput = {
  name: string
  durationMinutes: number
  price: number
}

export type AddBookingInput = {
  serviceId: string
  clientName: string
  clientPhone: string
  date: string
  time: string
}
