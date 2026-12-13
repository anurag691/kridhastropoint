import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'gold' | 'outline-light' | 'green'
type Size = 'sm' | 'md' | 'lg'

type Common = {
  children: ReactNode
  className?: string
  variant?: Variant
  size?: Size
}

const variants: Record<Variant, string> = {
  primary:
    'bg-orange text-cream hover:bg-orange-deep shadow-[0_12px_32px_-12px_rgba(229,107,46,0.65)]',
  secondary: 'bg-ink text-cream hover:bg-ink-soft',
  ghost: 'bg-transparent text-ink hover:bg-mist',
  gold: 'bg-transparent border border-orange/55 text-orange hover:bg-orange/10',
  'outline-light': 'bg-transparent border border-peach/50 text-peach hover:bg-white/10',
  green: 'bg-leaf text-cream hover:bg-grove shadow-[0_12px_32px_-14px_rgba(111,154,106,0.55)]',
}

const sizes: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.14em] uppercase',
  md: 'px-5 sm:px-6 py-3 text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.12em] uppercase',
  lg: 'px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.14em] uppercase',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-body font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:opacity-50'

type ButtonProps = Common & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}

type LinkButtonProps = Common & {
  to: string
  external?: boolean
}

export function LinkButton({
  children,
  className,
  variant = 'primary',
  size = 'md',
  to,
  external,
}: LinkButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  if (external || to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:')) {
    return (
      <a href={to} className={classes} target={to.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={classes}>
      {children}
    </Link>
  )
}
