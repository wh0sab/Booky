import { motion, useReducedMotion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  ACTIVE_HERO_HEADLINE,
  ACTIVE_PRIMARY_CTA,
  HERO_SUPPORTING,
  SECONDARY_CTA,
} from '../constants/landing'
import { ZelligeMark } from './ZelligeMark'

/**
 * Headline options (active set in constants/landing.ts):
 * - "Your booking calendar, without the phone calls"
 * - "Bookings that run themselves — while you focus on clients"
 * - "The booking page Moroccan salons and studios deserve"
 *
 * CTA options:
 * - "Join now" | "Start free" | "Claim your page"
 */
export function Hero() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()

  const fadeUp = (delay: number) =>
    reduceMotion
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: 'easeOut' as const },
        }

  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-24"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute -right-6 top-6 text-teal opacity-[0.12] sm:right-4 sm:top-10 lg:right-16 lg:top-8 lg:opacity-[0.14]"
        aria-hidden="true"
      >
        <ZelligeMark variant="star" size={320} />
      </div>

      <div className="relative mx-auto max-w-[1440px]">
        <div className="max-w-3xl">
          <motion.h1
            id="hero-heading"
            className="font-display text-[2.35rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]"
            {...fadeUp(0)}
          >
            {ACTIVE_HERO_HEADLINE}
          </motion.h1>

          <motion.p
            className="mt-5 max-w-xl font-sans text-base font-medium leading-relaxed text-muted sm:text-lg"
            {...fadeUp(0.1)}
          >
            {HERO_SUPPORTING}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            {...fadeUp(0.2)}
          >
            <motion.button
              type="button"
              onClick={() => navigate('/onboarding?tier=gold')}
              className="rounded-[10px] bg-teal px-6 py-3.5 font-sans text-[15px] font-semibold text-paper transition-colors hover:bg-teal-deep"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              {ACTIVE_PRIMARY_CTA}
            </motion.button>

            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-[10px] px-5 py-3.5 font-sans text-[15px] font-semibold text-teal transition-colors hover:bg-teal-pale"
            >
              {SECONDARY_CTA}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
