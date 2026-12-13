import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import type { ReactNode } from 'react'
import { images } from '@/data/images'

export function PageHero({
  eyebrow,
  title,
  subtitle,
  hindi,
  image,
  children,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  hindi?: string
  image?: string
  children?: ReactNode
  dark?: boolean
}) {
  const bg = image ?? images.orangeSky

  return (
    <section className="relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20 md:pt-40 md:pb-28 grain min-h-[46vh] sm:min-h-[52vh] flex items-end bg-grove text-cream">
      <Media src={bg} className="absolute inset-0" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-r from-grove/90 via-grove/65 to-orange/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-grove/85 via-transparent to-sage/35" />
      <div className="container-premium section-pad relative z-10 max-w-4xl pb-2">
        <Reveal>
          {eyebrow ? <p className="label-mono mb-4">{eyebrow}</p> : null}
          <h1 className="font-display text-[1.85rem] sm:text-4xl md:text-5xl lg:text-6xl leading-[1.12] text-balance break-words text-cream">
            {title}
          </h1>
          {hindi ? <p className="mt-4 font-hindi text-xl md:text-2xl text-fern">{hindi}</p> : null}
          {subtitle ? (
            <p className="mt-5 text-base md:text-lg text-peach/85 max-w-2xl leading-relaxed">{subtitle}</p>
          ) : null}
          {children}
        </Reveal>
      </div>
    </section>
  )
}

