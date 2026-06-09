interface SkeletonLoaderProps {
  className?: string
  lines?: number
}

export function SkeletonLoader({ className = '', lines = 1 }: SkeletonLoaderProps) {
  if (lines === 1) {
    return <div className={`citizen-skeleton h-4 ${className}`} aria-hidden="true" />
  }
  return (
    <div className={`space-y-3 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="citizen-skeleton h-4" style={{ width: `${100 - i * 15}%` }} />
      ))}
    </div>
  )
}
