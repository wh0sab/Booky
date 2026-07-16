type EmptyStateProps = {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start rounded-[14px] border border-dashed border-line bg-paper-dim/60 px-6 py-10 sm:px-8">
      <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-2 max-w-md font-sans text-[15px] font-medium leading-relaxed text-muted">
        {description}
      </p>
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 rounded-[10px] bg-teal px-5 py-2.5 font-sans text-[15px] font-semibold text-paper transition-colors hover:bg-teal-deep"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}
