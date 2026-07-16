import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DEFAULT_AVAILABILITY } from '../constants/business'
import { createId, slugify } from '../lib/ids'
import type {
  AddBookingInput,
  AddServiceInput,
  Booking,
  BookingStatus,
  Business,
  CreateBusinessInput,
  Service,
  TierId,
  WeeklyAvailability,
} from '../types/session'

type SessionState = {
  business: Business | null
  services: Service[]
  availability: WeeklyAvailability
  bookings: Booking[]

  createBusiness: (input: CreateBusinessInput) => Business
  setTier: (tier: TierId) => void
  addService: (input: AddServiceInput) => Service
  updateService: (
    id: string,
    patch: Partial<Pick<Service, 'name' | 'durationMinutes' | 'price'>>,
  ) => void
  removeService: (id: string) => void
  updateAvailability: (next: WeeklyAvailability) => void
  addBooking: (input: AddBookingInput) => Booking
  updateBookingStatus: (id: string, status: BookingStatus) => void
}

/**
 * Demo session store — localStorage today, Supabase-backed repository later.
 * Keep domain shape stable so UI pages only talk to these actions.
 */
export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      business: null,
      services: [],
      availability: DEFAULT_AVAILABILITY,
      bookings: [],

      createBusiness: (input) => {
        const business: Business = {
          id: createId('biz'),
          name: input.name.trim(),
          slug: slugify(input.name),
          city: input.city.trim(),
          category: input.category,
          tier: input.tier,
        }

        set({
          business,
          services: [],
          availability: structuredClone(DEFAULT_AVAILABILITY),
          bookings: [],
        })

        return business
      },

      setTier: (tier) => {
        const current = get().business
        if (!current) return
        set({ business: { ...current, tier } })
      },

      addService: (input) => {
        const service: Service = {
          id: createId('svc'),
          name: input.name.trim(),
          durationMinutes: input.durationMinutes,
          price: input.price,
        }
        set({ services: [...get().services, service] })
        return service
      },

      updateService: (id, patch) => {
        set({
          services: get().services.map((service) =>
            service.id === id
              ? {
                  ...service,
                  ...patch,
                  name: patch.name !== undefined ? patch.name.trim() : service.name,
                }
              : service,
          ),
        })
      },

      removeService: (id) => {
        set({ services: get().services.filter((service) => service.id !== id) })
      },

      updateAvailability: (next) => {
        set({ availability: next })
      },

      addBooking: (input) => {
        const booking: Booking = {
          id: createId('bkg'),
          serviceId: input.serviceId,
          clientName: input.clientName.trim(),
          clientPhone: input.clientPhone.trim(),
          date: input.date,
          time: input.time,
          status: 'Pending',
        }
        set({ bookings: [...get().bookings, booking] })
        return booking
      },

      updateBookingStatus: (id, status) => {
        set({
          bookings: get().bookings.map((booking) =>
            booking.id === id ? { ...booking, status } : booking,
          ),
        })
      },
    }),
    {
      name: 'booky-session',
      version: 1,
    },
  ),
)
