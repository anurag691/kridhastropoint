import { cn } from '@/lib/utils'

type MediaProps = {
  src: string
  alt?: string
  className?: string
  imgClassName?: string
  veil?: 'bottom' | 'side' | 'none'
  loading?: 'lazy' | 'eager'
}

export function Media({
  src,
  alt = '',
  className,
  imgClassName,
  veil = 'none',
  loading = 'lazy',
}: MediaProps) {
  return (
    <div className={cn('media-frame', className)}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={cn('img-cover transition-transform duration-700 ease-out', imgClassName)}
      />
      {veil === 'bottom' ? <div className="pointer-events-none absolute inset-0 veil-bottom" /> : null}
      {veil === 'side' ? <div className="pointer-events-none absolute inset-0 veil-side" /> : null}
    </div>
  )
}
