import {
  ACTIVE_PRICING_HEADLINE,
  PRICING_SUBHEADING,
  PRICING_TIERS,
} from '../constants/landing'
import { PricingCard } from './PricingCard'

/**
 * Pricing heading options (active set in constants/landing.ts):
 * - "Simple pricing, one plan away from growing"
 * - "Pick a plan. Grow at your pace."
 * - "Transparent pricing for Moroccan businesses"
 */
export function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="pricing-heading"
            className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {ACTIVE_PRICING_HEADLINE}
          </h2>
          <p className="mt-4 font-sans text-base font-medium leading-relaxed text-muted sm:text-lg">
            {PRICING_SUBHEADING}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:mt-16 md:grid-cols-3 md:gap-5 lg:gap-8">
          {PRICING_TIERS.map((tier) => (
            <PricingCard
              key={tier.id}
              tierId={tier.id}
              name={tier.name}
              priceMad={tier.priceMad}
              featured={tier.featured}
              accent={tier.accent}
              ctaLabel={tier.ctaLabel}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
