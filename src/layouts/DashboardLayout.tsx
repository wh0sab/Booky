import { useEffect, useState } from 'react'
import { NavLink, Outlet, Navigate, Link } from 'react-router-dom'
import {
  CalendarClock,
  CalendarDays,
  Clock3,
  ExternalLink,
  LayoutDashboard,
  Menu,
  Settings,
  Scissors,
  X,
} from 'lucide-react'
import { PLATFORM_NAME } from '../constants/landing'
import { useSessionStore } from '../store/sessionStore'
import { TierBadge } from '../components/TierBadge'
import { ZelligeMark } from '../components/ZelligeMark'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/bookings', label: 'Bookings', icon: CalendarDays, end: false },
  { to: '/dashboard/services', label: 'Services', icon: Scissors, end: false },
  {
    to: '/dashboard/availability',
    label: 'Availability',
    icon: Clock3,
    end: false,
  },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings, end: false },
] as const

export function DashboardLayout() {
  const business = useSessionStore((s) => s.business)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  if (!business) {
    return <Navigate to="/" replace />
  }

  const bookingPath = `/book/${business.slug}`

  return (
    <div className="min-h-svh bg-paper-dim text-ink">
      <div className="mx-auto flex min-h-svh max-w-[1440px]">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-line bg-paper lg:flex">
          <DashboardSidebarNav
            businessName={business.name}
            tier={business.tier}
            onNavigate={() => undefined}
          />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 backdrop-blur-sm sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex rounded-[10px] p-2 text-ink lg:hidden"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <p className="truncate font-sans text-sm font-semibold text-muted lg:hidden">
                {business.name}
              </p>
            </div>

            <Link
              to={bookingPath}
              className="inline-flex items-center gap-2 rounded-[10px] bg-teal-pale px-3 py-2 font-sans text-sm font-semibold text-teal transition-colors hover:bg-teal hover:text-paper"
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span className="hidden sm:inline">View my booking page</span>
              <span className="sm:hidden">Booking page</span>
            </Link>
          </header>

          {mobileOpen ? (
            <div className="border-b border-line bg-paper lg:hidden">
              <DashboardSidebarNav
                businessName={business.name}
                tier={business.tier}
                onNavigate={() => setMobileOpen(false)}
                compact
              />
            </div>
          ) : null}

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

function DashboardSidebarNav({
  businessName,
  tier,
  onNavigate,
  compact = false,
}: {
  businessName: string
  tier: 'silver' | 'gold' | 'platinum'
  onNavigate: () => void
  compact?: boolean
}) {
  return (
    <div className={`flex h-full flex-col ${compact ? 'px-4 py-4' : 'px-4 py-5'}`}>
      <Link
        to="/dashboard"
        onClick={onNavigate}
        className="mb-6 flex items-center gap-2.5 rounded-[10px] px-1"
      >
        <ZelligeMark size={28} />
        <div className="min-w-0">
          <p className="font-sans text-xs font-semibold uppercase tracking-wide text-muted">
            {PLATFORM_NAME}
          </p>
          <p className="truncate font-display text-base font-semibold text-ink">
            {businessName}
          </p>
        </div>
      </Link>

      <nav className="flex flex-1 flex-col gap-1" aria-label="Dashboard">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 font-sans text-[15px] font-semibold transition-colors ${
                isActive
                  ? 'bg-teal-pale text-teal'
                  : 'text-ink/80 hover:bg-paper-dim hover:text-ink'
              }`
            }
          >
            <Icon size={18} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-4 border-t border-line pt-4">
        <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-wide text-muted">
          Plan
        </p>
        <div className="flex items-center gap-2">
          <CalendarClock size={16} className="text-muted" aria-hidden="true" />
          <TierBadge tier={tier} />
        </div>
      </div>
    </div>
  )
}
