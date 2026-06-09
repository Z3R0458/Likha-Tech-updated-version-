interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md'
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'font-display font-extrabold tracking-widest uppercase cursor-pointer transition-all duration-200'
  const sizes = {
    sm: 'text-xs px-3.5 py-1.5',
    md: 'text-sm px-6 py-3',
  }
  const variants = {
    primary: 'bg-red-aid text-white border-none hover:bg-red-dark',
    secondary: 'bg-transparent text-text-aid border border-border-aid hover:border-text-aid',
  }
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
