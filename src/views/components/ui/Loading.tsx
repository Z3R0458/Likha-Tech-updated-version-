export function Loading({ label = 'LOADING…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2.5 py-10 text-muted-aid font-display text-sm tracking-widest">
      <div className="w-5 h-5 border-2 border-border-aid border-t-red-aid rounded-full animate-spin-aid" />
      {label}
    </div>
  )
}
