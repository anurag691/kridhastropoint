import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type SectionProps = {
  id?: string
  children: ReactNode
  className?: string
  tone?: 'light' | 'sand' | 'dark' | 'mist' | 'orange'
  containerClassName?: string
}

const tones = {
  light: 'bg-cream text-ink',
  sand: 'bg-sand/70 text-ink',
  mist: 'bg-mist/80 text-ink',
  dark: 'bg-gradient-to-br from-ink via-cosmic to-orange-deep text-cream grain relative overflow-hidden',
  orange: 'bg-gradient-to-br from-orange to-orange-deep text-cream relative overflow-hidden',
}

export function Section({
  id,
  children,
  className,
  tone = 'light',
  containerClassName,
}: SectionProps) {
  return (
    <section id={id} className={cn('section-pad py-14 sm:py-20 md:py-28', tones[tone], className)}>
      <div className={cn('container-premium relative z-10', containerClassName)}>{children}</div>
    </section>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  hindi,
  align = 'left',
  light,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  hindi?: string
  align?: 'left' | 'center'
  light?: boolean
}) {
  return (
    <div className={cn('mb-12 md:mb-16 max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow ? <p className="label-mono mb-4">{eyebrow}</p> : null}
      <h2
        className={cn(
          'text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.15] text-balance break-words',
          light ? 'text-cream' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={cn('mt-5 text-base md:text-lg leading-relaxed', light ? 'text-peach/90' : 'text-stone')}>
          {subtitle}
        </p>
      ) : null}
      {hindi ? (
        <p className={cn('mt-3 font-hindi text-lg md:text-xl', light ? 'text-fern' : 'text-grove')}>{hindi}</p>
      ) : null}
    </div>
  )
}
