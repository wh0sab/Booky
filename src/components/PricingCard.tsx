import { Check } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import type { PricingAccent } from '../constants/landing'
import { SHARED_FEATURES } from '../constants/landing'

type PricingCardProps = {
  name: string
  priceMad: number
  featured?: boolean
  accent: PricingAccent
  ctaLabel: string
  tierId: string
}

export function PricingCard({
  name,
  priceMad,
  featured = false,
  accent,
  ctaLabel,
  tierId,
}: PricingCardProps) {
  const reduceMotion = useReducedMotion()
  const navigate = useNavigate()
  const isGoldAccent = accent === 'gold'

  return (
    <motion.article
      className={`relative flex h-full flex-col rounded-[14px] border bg-paper p-6 transition-[border-color,box-shadow] duration-200 ease-out hover:shadow-[0_10px_20px_rgba(27,31,39,0.08)] sm:p-7 ${
        featured
          ? 'z-10 border-2 border-teal shadow-[0_4px_20px_rgba(27,31,39,0.06)] md:scale-[1.04]'
          : isGoldAccent
            ? 'border border-line border-t-[3px] border-t-gold hover:border-gold'
            : 'border border-line hover:border-teal'
      }`}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {featured ? (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-[10px] bg-gold-pale px-3 py-1 font-sans text-xs font-bold tracking-wide text-gold">
          Most popular
        </span>
      ) : null}

      {isGoldAccent && !featured ? (
        <span className="mb-3 inline-flex w-fit rounded-[10px] bg-gold-pale px-2.5 py-1 font-sans text-xs font-bold tracking-wide text-gold">
          Premium
        </span>
      ) : null}

      <h3 className="font-display text-2xl font-semibold text-ink">{name}</h3>

      <p className="mt-3 flex items-baseline gap-1">
        <span className="font-digits text-4xl font-semibold tracking-tight text-ink">
          {priceMad}
        </span>
        <span className="font-sans text-sm font-semibold text-muted">MAD/mo</span>
      </p>

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {SHARED_FEATURES.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 font-sans text-[15px] font-medium text-ink"
          >
            <Check
              size={18}
              className={`mt-0.5 shrink-0 ${isGoldAccent ? 'text-gold' : 'text-teal'}`}
              strokeWidth={2.25}
              aria-hidden="true"
            />
            {feature}
          </li>
        ))}
      </ul>

      <motion.button
        type="button"
        onClick={() => navigate(`/onboarding?tier=${tierId}`)}
        className={`mt-8 w-full rounded-[10px] px-5 py-3 font-sans text-[15px] font-semibold transition-colors ${
          featured
            ? 'bg-teal text-paper hover:bg-teal-deep'
            : isGoldAccent
              ? 'bg-gold-pale text-ink hover:bg-gold/20'
              : 'bg-teal-pale text-teal hover:bg-teal hover:text-paper'
        }`}
        whileHover={reduceMotion ? undefined : { scale: 1.02 }}
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      >
        {ctaLabel}
      </motion.button>
    </motion.article>
  )
}
