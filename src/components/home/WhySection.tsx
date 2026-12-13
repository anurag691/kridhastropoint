import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { useLanguage } from '@/context/LanguageContext'
import { images } from '@/data/images'

const whyImages = [
  images.astrology, // Integrated Vedic Knowledge
  images.founder, // Personal Guidance
  images.books, // Structured Learning
  images.yogaStudio, // Live theory + practical
  images.mantra, // Hindi English / practice
  images.handsPrayer, // Compassion ethical
]

export function WhySection() {
  const { t, isHi } = useLanguage()

  return (
    <Section tone="mist" className="!py-24 md:!py-32">
      <Reveal>
        <SectionHeader title={t.why.heading} align="center" />
      </Reveal>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {t.why.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <article className="group relative min-h-[16rem] overflow-hidden rounded-2xl">
              <Media src={whyImages[i]} className="absolute inset-0" imgClassName="group-hover:scale-105" veil="bottom" />
              <div className="absolute inset-0 bg-gradient-to-t from-grove/80 via-grove/35 to-orange/10" />
              <div className="absolute inset-x-0 bottom-0 z-[2] p-6">
                <p className="label-mono mb-2 text-orange-soft">0{i + 1}</p>
                <h3 className={`font-display text-2xl text-cream ${isHi ? 'font-hindi' : ''}`}>{item.title}</h3>
                <p className={`mt-2 text-sm text-peach/85 ${isHi ? 'font-hindi' : ''}`}>{item.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
