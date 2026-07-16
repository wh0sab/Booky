type ZelligeMarkProps = {
  size?: number
  className?: string
  /** Decorative watermark — star only, no badge chrome. */
  variant?: 'badge' | 'star'
  'aria-hidden'?: boolean | 'true' | 'false'
}

/**
 * Zellige-inspired 8-point geometric star mark.
 * Default: teal rounded-square badge (~25% radius) with a paper cut-out star.
 */
export function ZelligeMark({
  size = 36,
  className = '',
  variant = 'badge',
  'aria-hidden': ariaHidden,
}: ZelligeMarkProps) {
  const isHidden =
    ariaHidden === true || ariaHidden === 'true' || variant === 'star'

  if (variant === 'star') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path d={STAR_PATH} fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-teal ${className}`}
      role={isHidden ? undefined : 'img'}
      aria-label={isHidden ? undefined : 'Booky mark'}
      aria-hidden={isHidden ? true : undefined}
    >
      <rect width="32" height="32" rx="8" fill="currentColor" />
      <path d={STAR_PATH} fill="var(--color-paper)" />
    </svg>
  )
}

/** Regular 8-point star (alternating outer/inner radii) centered in 32×32. */
const STAR_PATH =
  'M16 5 L17.76 11.75 L23.78 8.22 L20.25 14.24 L27 16 L20.25 17.76 L23.78 23.78 L17.76 20.25 L16 27 L14.24 20.25 L8.22 23.78 L11.75 17.76 L5 16 L11.75 14.24 L8.22 8.22 L14.24 11.75 Z'
