export default function PageLoader() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-navy-900" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <span className="size-10 animate-spin rounded-full border-2 border-white/15 border-t-accent-400" aria-hidden="true" />
        <span className="text-sm text-slate-400">Loading…</span>
      </div>
    </div>
  )
}
