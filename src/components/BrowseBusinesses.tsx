/**
 * BrowseBusinesses — image-led discovery grid under the hero.
 * Lets visitors browse realistic businesses they'd book, and spark ideas for later.
 * Static placeholder data until real business listings exist.
 */

import { Star } from 'lucide-react'

type BrowseCategory =
  | 'Salon'
  | 'Barber'
  | 'Nail studio'
  | 'Gym'
  | 'Tutor'
  | 'Clinic'

type BrowseBusiness = {
  id: string
  name: string
  city: string
  category: BrowseCategory
  rating: number
  /** Unsplash placeholder — swap for real business photos later. */
  imageUrl: string
  imageAlt: string
}

/**
 * PLACEHOLDER DATA — 8 fake Moroccan businesses with stock photos.
 * Replace with live listings (name, city, category, cover image, rating) later.
 */
const BROWSE_BUSINESSES: BrowseBusiness[] = [
  {
    id: 'b1',
    name: 'Atelier Nour',
    city: 'Casablanca',
    category: 'Salon',
    rating: 4.9,
    imageUrl:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Salon interior with styling chairs',
  },
  {
    id: 'b2',
    name: 'Barbershop Atlas',
    city: 'Tangier',
    category: 'Barber',
    rating: 4.8,
    imageUrl:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Barbershop chairs and mirrors',
  },
  {
    id: 'b3',
    name: 'Studio Lalla Nail',
    city: 'Rabat',
    category: 'Nail studio',
    rating: 4.7,
    imageUrl:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Nail studio manicure setup',
  },
  {
    id: 'b4',
    name: 'Fit Medina Gym',
    city: 'Marrakech',
    category: 'Gym',
    rating: 4.6,
    imageUrl:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Gym floor with weights',
  },
  {
    id: 'b5',
    name: 'Dr. Amrani Clinic',
    city: 'Fes',
    category: 'Clinic',
    rating: 5.0,
    imageUrl:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Bright modern clinic hallway',
  },
  {
    id: 'b6',
    name: 'Tutors of Agdal',
    city: 'Rabat',
    category: 'Tutor',
    rating: 4.8,
    imageUrl:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Tutor working with a student',
  },
  {
    id: 'b7',
    name: 'Coupe & Style',
    city: 'Agadir',
    category: 'Barber',
    rating: 4.5,
    imageUrl:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Barber cutting hair',
  },
  {
    id: 'b8',
    name: 'Maison Zahra',
    city: 'Casablanca',
    category: 'Salon',
    rating: 4.9,
    imageUrl:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Hair styling in a salon',
  },
]

export function BrowseBusinesses() {
  return (
    <section
      id="browse"
      className="scroll-mt-20 bg-paper-dim px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      aria-labelledby="browse-heading"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="browse-heading"
            className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Book a business near you
          </h2>
          <p className="mt-3 font-sans text-base font-medium leading-relaxed text-muted sm:text-lg">
            Browse salons, barbers, and studios across Morocco — pick one now,
            or save the idea for next time.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {BROWSE_BUSINESSES.map((business) => (
            <li key={business.id}>
              <button
                type="button"
                onClick={() => console.log('browse business:', business.name)}
                className="group flex w-full flex-col overflow-hidden rounded-[14px] border border-line bg-paper text-left shadow-[0_2px_12px_rgba(27,31,39,0.04)] transition-[border-color,transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:border-teal hover:shadow-[0_4px_12px_rgba(27,31,39,0.06)]"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-paper-dim">
                  <img
                    src={business.imageUrl}
                    alt={business.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-1 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-sans text-[15px] font-semibold text-ink">
                      {business.name}
                    </p>
                    <p className="inline-flex shrink-0 items-center gap-1 font-sans text-sm font-medium text-ink">
                      <Star
                        size={14}
                        className="fill-gold text-gold"
                        aria-hidden="true"
                      />
                      <span className="font-digits font-semibold">
                        {business.rating.toFixed(1)}
                      </span>
                    </p>
                  </div>
                  <p className="font-sans text-sm font-medium text-muted">
                    {business.city} · {business.category}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
