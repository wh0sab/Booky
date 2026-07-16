import {
  FOOTER_LINKS,
  PLATFORM_NAME,
} from '../constants/landing'
import { ZelligeMark } from './ZelligeMark'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="flex items-center gap-2.5">
          <ZelligeMark size={28} className="text-teal" aria-hidden="true" />
          <span className="font-sans text-base font-bold tracking-tight">
            {PLATFORM_NAME}
          </span>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-sans text-sm font-semibold text-paper/80 transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="font-sans text-sm font-medium text-paper/60">
          © {year} {PLATFORM_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
