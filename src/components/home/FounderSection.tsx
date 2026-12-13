import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { useLanguage } from '@/context/LanguageContext'
import { images } from '@/data/images'

export function FounderSection() {
  const { t, isHi } = useLanguage()

  return (
    <Section id="founder" tone="mist" className="!py-24 md:!py-32">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[1.5rem] bg-gradient-to-br from-orange/30 to-sage/40 blur-md" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-orange/20 shadow-[var(--shadow-soft)]">
              <img src={images.founder} alt="Pt. Dev Tiwari" className="h-full w-full object-cover object-top" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Media src={images.templeLight} className="aspect-[4/3] rounded-xl overflow-hidden" />
            <Media src={images.forestLight} className="aspect-[4/3] rounded-xl overflow-hidden" />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <p className="label-mono mb-4">{t.founder.role}</p>
          <h2 className={`font-display text-4xl md:text-5xl text-ink ${isHi ? 'font-hindi' : ''}`}>
            {t.founder.heading}
          </h2>
          <p className={`mt-6 text-lg text-stone leading-relaxed ${isHi ? 'font-hindi' : ''}`}>{t.founder.body}</p>
          <blockquote
            className={`mt-8 border-l-4 border-orange pl-5 font-display text-2xl md:text-3xl text-grove leading-snug ${isHi ? 'font-hindi' : 'italic'}`}
          >
            {t.founder.philosophy}
          </blockquote>
          <ul className="mt-8 grid sm:grid-cols-2 gap-3">
            {t.founder.points.map((point) => (
              <li
                key={point}
                className={`text-sm text-ink-soft border border-sage/40 bg-paper px-4 py-3 rounded-xl ${isHi ? 'font-hindi' : ''}`}
              >
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
