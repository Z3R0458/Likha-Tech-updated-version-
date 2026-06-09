interface PanelProps {
  title?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
  bodyClassName?: string
  noPadding?: boolean
}

export function Panel({
  title,
  action,
  children,
  className = '',
  bodyClassName = '',
  noPadding = false,
}: PanelProps) {
  return (
    <div className={`bg-surface-2 border border-border-aid ${className}`}>
      {title && (
        <div className="px-6 py-4 border-b border-border-aid flex items-center justify-between">
          <div className="font-display text-base font-extrabold tracking-widest uppercase">{title}</div>
          {action}
        </div>
      )}
      <div className={noPadding ? bodyClassName : `p-0 ${bodyClassName}`}>{children}</div>
    </div>
  )
}
