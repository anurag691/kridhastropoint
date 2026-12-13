import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { useLanguage } from '@/context/LanguageContext'
import { galleryImages } from '@/data/images'
import { cn } from '@/lib/utils'

export function GallerySection() {
  const { t, lang, isHi } = useLanguage()
  const [cat, setCat] = useState(0)
  const [active, setActive] = useState<(typeof galleryImages)[number] | null>(null)

  const filtered = useMemo(
    () => (cat === 0 ? galleryImages : galleryImages.filter((item) => item.cat === cat)),
    [cat],
  )

  return (
    <Section tone="sand" className="!py-24 md:!py-32">
      <Reveal>
        <SectionHeader title={t.gallery.heading} subtitle={t.gallery.subtitle} />
      </Reveal>

      <div className="flex flex-wrap gap-2 mb-8">
        {t.gallery.categories.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setCat(i)}
            className={cn(
              'rounded-full px-3.5 py-2 text-xs border transition-colors',
              cat === i ? 'bg-orange text-cream border-orange' : 'border-sage/40 bg-paper text-ink-soft hover:border-orange/40',
              isHi && 'font-hindi',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {filtered.map((item, i) => (
          <Reveal key={`${item.src}-${i}`} delay={i * 0.02}>
            <button
              type="button"
              onClick={() => setActive(item)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl text-left"
            >
              <Media src={item.src} className="absolute inset-0" imgClassName="group-hover:scale-105" />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors duration-500" />
              <span className={`absolute bottom-3 left-3 right-3 z-[2] text-sm text-cream opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all ${isHi ? 'font-hindi' : ''}`}>
                {lang === 'hi' ? item.hi : item.en}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[60] bg-ink/92 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <button type="button" className="absolute top-5 right-5 text-cream hover:text-orange" aria-label="Close" onClick={() => setActive(null)}>
            <X className="size-7" />
          </button>
          <img
            src={active.src}
            alt={lang === 'hi' ? active.hi : active.en}
            className="max-h-[85vh] max-w-full object-contain rounded-xl shadow-[var(--shadow-soft)]"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </Section>
  )
}
