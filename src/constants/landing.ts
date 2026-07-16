/** Swap this single constant to rename the product across the landing page. */
export const PLATFORM_NAME = 'Booky'

/**
 * Hero headline options — swap ACTIVE_HERO_HEADLINE to try another:
 * 1. "Your booking calendar, without the phone calls"
 * 2. "Bookings that run themselves — while you focus on clients"
 * 3. "The booking page Moroccan salons and studios deserve"
 */
export const HERO_HEADLINE_OPTIONS = [
  'Your booking calendar, without the phone calls',
  'Bookings that run themselves — while you focus on clients',
  'The booking page Moroccan salons and studios deserve',
] as const

export const ACTIVE_HERO_HEADLINE = HERO_HEADLINE_OPTIONS[0]

export const HERO_SUPPORTING =
  'A booking page and dashboard built for salons, barbers, and studios across Morocco — no commission, no marketplace, just your business.'

/**
 * Primary CTA label options — swap ACTIVE_PRIMARY_CTA to try another:
 * 1. "Join now"
 * 2. "Start free"
 * 3. "Claim your page"
 */
export const PRIMARY_CTA_OPTIONS = [
  'Join now',
  'Start free',
  'Claim your page',
] as const

export const ACTIVE_PRIMARY_CTA = PRIMARY_CTA_OPTIONS[0]

export const SECONDARY_CTA = 'See how it works'

export const NAV_LINKS = [
  { label: 'Features', href: '#browse' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'For businesses', href: '#featured' },
] as const

/**
 * Pricing section heading options — swap ACTIVE_PRICING_HEADLINE to try another:
 * 1. "Simple pricing, one plan away from growing"
 * 2. "Pick a plan. Grow at your pace."
 * 3. "Transparent pricing for Moroccan businesses"
 */
export const PRICING_HEADLINE_OPTIONS = [
  'Simple pricing, one plan away from growing',
  'Pick a plan. Grow at your pace.',
  'Transparent pricing for Moroccan businesses',
] as const

export const ACTIVE_PRICING_HEADLINE = PRICING_HEADLINE_OPTIONS[0]

export const PRICING_SUBHEADING =
  'All three tiers include the same features for now — pricing and features will differentiate as we grow.'

/** Shared feature list — all tiers use this exact array until differentiation lands. */
export const SHARED_FEATURES = [
  'Branded booking page',
  'Unlimited bookings',
  'WhatsApp reminders',
  'Client management',
  'Calendar sync',
  'Basic analytics',
  'Staff schedules',
  'Email notifications',
] as const

/**
 * PLACEHOLDER PRICES — not final. Round mock MAD/mo numbers for layout only.
 * Replace before any public launch or sales conversation.
 */
export const PRICING_TIERS = [
  {
    id: 'silver',
    name: 'Silver',
    priceMad: 79,
    featured: false,
    accent: 'teal' as const,
    ctaLabel: 'Choose Silver',
  },
  {
    id: 'gold',
    name: 'Gold',
    priceMad: 149,
    featured: true,
    accent: 'teal' as const,
    ctaLabel: 'Choose Gold',
  },
  {
    id: 'platinum',
    name: 'Platinum',
    priceMad: 299,
    featured: false,
    accent: 'gold' as const,
    ctaLabel: 'Choose Platinum',
  },
] as const

export type PricingTierId = (typeof PRICING_TIERS)[number]['id']
export type PricingAccent = (typeof PRICING_TIERS)[number]['accent']

export const FOOTER_LINKS = [
  { label: 'Privacy', href: '#privacy' },
  { label: 'Terms', href: '#terms' },
  { label: 'Contact', href: '#contact' },
] as const
