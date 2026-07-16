import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  BUSINESS_CATEGORIES,
  MOROCCAN_CITIES,
  TIER_LABELS,
} from '../constants/business'
import { parseTier } from '../lib/ids'
import { useSessionStore } from '../store/sessionStore'
import type { BusinessCategory } from '../types/session'
import { TierBadge } from '../components/TierBadge'
import { ZelligeMark } from '../components/ZelligeMark'
import { PLATFORM_NAME } from '../constants/landing'

type FormErrors = {
  name?: string
  city?: string
}

export function OnboardingPage() {
  const [params] = useSearchParams()
  const tier = useMemo(() => parseTier(params.get('tier')), [params])
  const navigate = useNavigate()
  const createBusiness = useSessionStore((s) => s.createBusiness)

  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [category, setCategory] = useState<BusinessCategory>('Salon')
  const [errors, setErrors] = useState<FormErrors>({})

  function validate(): FormErrors {
    const next: FormErrors = {}
    if (!name.trim()) next.name = 'Business name is required'
    if (!city.trim()) next.city = 'City is required'
    return next
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    createBusiness({
      name,
      city,
      category,
      tier,
    })
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="min-h-svh bg-paper px-5 py-10 sm:px-8">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 font-sans text-sm font-semibold text-muted hover:text-teal"
        >
          <ZelligeMark size={24} aria-hidden="true" />
          {PLATFORM_NAME}
        </Link>

        <div className="rounded-[14px] border border-line bg-paper p-6 shadow-[0_4px_20px_rgba(27,31,39,0.05)] sm:p-8">
          <p className="font-sans text-sm font-semibold text-muted">
            You selected:{' '}
            <span className="ml-1 inline-flex align-middle">
              <TierBadge tier={tier} />
            </span>
            <span className="sr-only">{TIER_LABELS[tier]}</span>
          </p>

          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink">
            Create your business
          </h1>
          <p className="mt-2 font-sans text-[15px] font-medium text-muted">
            This is a demo — no payment is required right now
          </p>

          <form className="mt-8 space-y-5" onSubmit={onSubmit} noValidate>
            <div>
              <label
                htmlFor="business-name"
                className="mb-1.5 block font-sans text-sm font-semibold text-ink"
              >
                Business name
              </label>
              <input
                id="business-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-[10px] border border-line bg-paper px-3.5 py-2.5 font-sans text-[15px] text-ink placeholder:text-muted/70 focus:border-teal"
                placeholder="e.g. Atelier Nour"
                autoComplete="organization"
              />
              {errors.name ? (
                <p className="mt-1.5 font-sans text-sm font-medium text-danger">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="city"
                className="mb-1.5 block font-sans text-sm font-semibold text-ink"
              >
                City
              </label>
              <select
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-[10px] border border-line bg-paper px-3.5 py-2.5 font-sans text-[15px] text-ink focus:border-teal"
              >
                <option value="">Select a city</option>
                {MOROCCAN_CITIES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.city ? (
                <p className="mt-1.5 font-sans text-sm font-medium text-danger">
                  {errors.city}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="category"
                className="mb-1.5 block font-sans text-sm font-semibold text-ink"
              >
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as BusinessCategory)
                }
                className="w-full rounded-[10px] border border-line bg-paper px-3.5 py-2.5 font-sans text-[15px] text-ink focus:border-teal"
              >
                {BUSINESS_CATEGORIES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full rounded-[10px] bg-teal px-5 py-3 font-sans text-[15px] font-semibold text-paper transition-colors hover:bg-teal-deep"
            >
              Create my business
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
