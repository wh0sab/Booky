import type { LucideIcon } from 'lucide-react'

type StatCardProps = {
  label: string
  value: number | string
  icon: LucideIcon
}

export function StatCard({ label, value, icon: Icon }: StatCardProps) {
  return (
    <article className="rounded-[14px] border border-line bg-paper p-5 shadow-[0_4px_20px_rgba(27,31,39,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-sans text-sm font-semibold text-muted">{label}</p>
          <p className="mt-2 font-digits text-3xl font-semibold tracking-tight text-ink">
            {value}
          </p>
        </div>
        <span
          className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-teal-pale text-teal"
          aria-hidden="true"
        >
          <Icon size={20} strokeWidth={2} />
        </span>
      </div>
    </article>
  )
}
