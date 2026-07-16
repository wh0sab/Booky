import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  ACTIVE_PRIMARY_CTA,
  NAV_LINKS,
  PLATFORM_NAME,
} from '../constants/landing'
import { useUiStore } from '../store/uiStore'
import { ZelligeMark } from './ZelligeMark'

export function Nav() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const { mobileNavOpen, toggleMobileNav, closeMobileNav } = useUiStore()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileNavOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobileNav()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileNavOpen, closeMobileNav])

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? 'bg-paper/95 shadow-[0_4px_20px_rgba(27,31,39,0.06)] backdrop-blur-sm'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12"
        aria-label="Primary"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-[10px] text-ink no-underline"
          onClick={closeMobileNav}
        >
          <ZelligeMark size={32} />
          <span className="font-sans text-lg font-bold tracking-tight">
            {PLATFORM_NAME}
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-sans text-[15px] font-semibold text-ink/80 transition-colors hover:text-teal"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <button
            type="button"
            onClick={() => navigate('/onboarding?tier=gold')}
            className="rounded-[10px] bg-teal px-5 py-2.5 font-sans text-[15px] font-semibold text-paper transition-colors hover:bg-teal-deep"
          >
            {ACTIVE_PRIMARY_CTA}
          </button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-[10px] p-2 text-ink md:hidden"
          aria-expanded={mobileNavOpen}
          aria-controls="mobile-nav"
          onClick={toggleMobileNav}
        >
          <span className="sr-only">
            {mobileNavOpen ? 'Close menu' : 'Open menu'}
          </span>
          {mobileNavOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileNavOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-paper px-5 pb-5 pt-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-[10px] px-3 py-3 font-sans text-base font-semibold text-ink hover:bg-paper-dim"
                  onClick={closeMobileNav}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              closeMobileNav()
              navigate('/onboarding?tier=gold')
            }}
            className="mt-3 w-full rounded-[10px] bg-teal px-5 py-3 font-sans text-[15px] font-semibold text-paper transition-colors hover:bg-teal-deep"
          >
            {ACTIVE_PRIMARY_CTA}
          </button>
        </div>
      ) : null}
    </header>
  )
}
