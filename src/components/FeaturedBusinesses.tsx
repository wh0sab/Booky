import {
  BookOpen,
  Dumbbell,
  Scissors,
  Sparkles,
  Star,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react'

type FeaturedCategory =
  | 'Salon'
  | 'Barber'
  | 'Nail studio'
  | 'Gym'
  | 'Tutor'
  | 'Clinic'

type FeaturedBusiness = {
  id: string
  name: string
  city: string
  category: FeaturedCategory
  rating: number
}

/**
 * PLACEHOLDER DATA — fake businesses for launch social proof.
 * Replace with real/public businesses once the platform has them.
 */
const FEATURED_BUSINESSES: FeaturedBusiness[] = [
  {
    id: '1',
    name: 'Atelier Nour',
    city: 'Casablanca',
    category: 'Salon',
    rating: 4.9,
  },
  {
    id: '2',
    name: 'Barbershop Atlas',
    city: 'Tangier',
    category: 'Barber',
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Studio Lalla Nail',
    city: 'Rabat',
    category: 'Nail studio',
    rating: 4.7,
  },
  {
    id: '4',
    name: 'Fit Medina Gym',
    city: 'Marrakech',
    category: 'Gym',
    rating: 4.6,
  },
  {
    id: '5',
    name: 'Dr. Amrani Clinic',
    city: 'Fes',
    category: 'Clinic',
    rating: 5.0,
  },
  {
    id: '6',
    name: 'Tutors of Agdal',
    city: 'Rabat',
    category: 'Tutor',
    rating: 4.8,
  },
]

const CATEGORY_ICONS: Record<FeaturedCategory, LucideIcon> = {
  Salon: Scissors,
  Barber: Scissors,
  'Nail studio': Sparkles,
  Gym: Dumbbell,
  Tutor: BookOpen,
  Clinic: Stethoscope,
}

const CATEGORY_ICON_BG: Record<FeaturedCategory, string> = {
  Salon: 'bg-teal-pale text-teal',
  Barber: 'bg-teal-pale text-teal',
  'Nail studio': 'bg-gold-pale text-gold',
  Gym: 'bg-teal-pale text-teal',
  Tutor: 'bg-gold-pale text-gold',
  Clinic: 'bg-teal-pale text-teal',
}

/**
 * Heading options:
 * - "Businesses already on Booky" (active)
 * - "Join businesses across Morocco"
 */
const SECTION_HEADING = 'Businesses already on Booky'
// const SECTION_HEADING = 'Join businesses across Morocco'

const SECTION_SUBHEADING =
  'A few of the salons, barbers, and studios using their own Booky page'

export function FeaturedBusinesses() {
  return (
    <section
      id="featured"
      className="scroll-mt-20 px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      aria-labelledby="featured-heading"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="featured-heading"
            className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {SECTION_HEADING}
          </h2>
          <p className="mt-3 font-sans text-base font-medium leading-relaxed text-muted sm:text-lg">
            {SECTION_SUBHEADING}
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {FEATURED_BUSINESSES.map((business) => {
            const Icon = CATEGORY_ICONS[business.category]
            return (
              <li key={business.id}>
                <button
                  type="button"
                  onClick={() => console.log(business.name)}
                  className="group relative flex w-full flex-col rounded-[14px] border border-line bg-paper p-4 text-left shadow-[0_2px_12px_rgba(27,31,39,0.04)] transition-[border-color,transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:border-teal hover:shadow-[0_4px_12px_rgba(27,31,39,0.06)] focus-visible:border-teal"
                >
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${CATEGORY_ICON_BG[business.category]}`}
                    aria-hidden="true"
                  >
                    <Icon size={18} strokeWidth={2} />
                  </span>

                  <p className="mt-3 font-sans text-[15px] font-semibold text-ink">
                    {business.name}
                  </p>
                  <p className="mt-0.5 font-sans text-sm font-medium text-muted">
                    {business.city} · {business.category}
                  </p>

                  <p className="mt-3 inline-flex items-center gap-1 font-sans text-sm font-medium text-ink">
                    <Star
                      size={14}
                      className="fill-gold text-gold"
                      aria-hidden="true"
                    />
                    <span className="font-digits font-semibold">
                      {business.rating.toFixed(1)}
                    </span>
                    <span className="sr-only"> star rating</span>
                  </p>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
