import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { TierBadge } from '../../components/TierBadge'
import { useSessionStore } from '../../store/sessionStore'
import type { TierId } from '../../types/session'

export function SettingsPage() {
  const business = useSessionStore((s) => s.business)
  const setTier = useSessionStore((s) => s.setTier)
  const [copied, setCopied] = useState(false)

  const publicUrl = useMemo(() => {
    if (!business) return ''
    return `${window.location.origin}/book/${business.slug}`
  }, [business])

  const displayPath = useMemo(() => {
    if (!business) return ''
    const host = window.location.host || 'yourdomain.com'
    return `${host}/book/${business.slug}`
  }, [business])

  if (!business) return null

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(publicUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          Settings
        </h1>
        <p className="mt-1 font-sans text-[15px] font-medium text-muted">
          Business details and your public booking link.
        </p>
      </div>

      <section className="rounded-[14px] border border-line bg-paper p-5 sm:p-6">
        <h2 className="font-display text-xl font-semibold text-ink">Business</h2>
        <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <dt className="font-sans text-xs font-semibold uppercase tracking-wide text-muted">
              Name
            </dt>
            <dd className="mt-1 font-display text-lg font-semibold text-ink">
              {business.name}
            </dd>
          </div>
          <div>
            <dt className="font-sans text-xs font-semibold uppercase tracking-wide text-muted">
              City
            </dt>
            <dd className="mt-1 font-sans text-[15px] font-semibold text-ink">
              {business.city}
            </dd>
          </div>
          <div>
            <dt className="font-sans text-xs font-semibold uppercase tracking-wide text-muted">
              Category
            </dt>
            <dd className="mt-1 font-sans text-[15px] font-semibold text-ink">
              {business.category}
            </dd>
          </div>
          <div>
            <dt className="mb-2 font-sans text-xs font-semibold uppercase tracking-wide text-muted">
              Plan tier
            </dt>
            <dd>
              <TierBadge
                tier={business.tier}
                onChange={(tier: TierId) => setTier(tier)}
              />
            </dd>
          </div>
        </dl>
      </section>

      <section className="rounded-[14px] border border-line bg-paper p-5 sm:p-6">
        <h2 className="font-display text-xl font-semibold text-ink">
          Public booking link
        </h2>
        <p className="mt-1 font-sans text-sm font-medium text-muted">
          Share this with clients so they can book directly.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={publicUrl}
            className="min-w-0 flex-1 truncate rounded-[10px] border border-line bg-paper-dim px-3.5 py-2.5 font-sans text-sm font-semibold text-teal hover:underline"
          >
            {displayPath}
          </a>
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-teal px-4 py-2.5 font-sans text-sm font-semibold text-paper transition-colors hover:bg-teal-deep"
          >
            {copied ? (
              <>
                <Check size={16} aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy size={16} aria-hidden="true" />
                Copy link
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  )
}
