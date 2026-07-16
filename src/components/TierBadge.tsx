import { TIER_LABELS } from '../constants/business'
import type { TierId } from '../types/session'

type TierBadgeProps = {
  tier: TierId
  /** When provided, badge becomes a compact tier switcher. */
  onChange?: (tier: TierId) => void
  className?: string
}

const TIER_STYLES: Record<TierId, string> = {
  silver: 'bg-paper-dim text-ink border-line',
  gold: 'bg-gold-pale text-gold border-gold/40',
  platinum: 'bg-ink text-paper border-ink',
}

const TIERS: TierId[] = ['silver', 'gold', 'platinum']

export function TierBadge({ tier, onChange, className = '' }: TierBadgeProps) {
  if (onChange) {
    return (
      <div
        className={`inline-flex rounded-[10px] border border-line bg-paper p-1 ${className}`}
        role="group"
        aria-label="Select plan tier"
      >
        {TIERS.map((option) => {
          const active = option === tier
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`rounded-[8px] px-2.5 py-1 font-sans text-xs font-bold transition-colors ${
                active
                  ? option === 'gold'
                    ? 'bg-gold-pale text-gold'
                    : option === 'platinum'
                      ? 'bg-ink text-paper'
                      : 'bg-teal-pale text-teal'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {TIER_LABELS[option]}
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <span
      className={`inline-flex items-center rounded-[10px] border px-2.5 py-1 font-sans text-xs font-bold tracking-wide ${TIER_STYLES[tier]} ${className}`}
    >
      {TIER_LABELS[tier]}
    </span>
  )
}
