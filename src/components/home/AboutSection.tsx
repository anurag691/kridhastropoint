import { Link } from 'react-router-dom'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { useLanguage } from '@/context/LanguageContext'
import { images } from '@/data/images'

export function AboutSection() {
  const { t, isHi } = useLanguage()
  const pillars = [
    { title: t.about.pillar1Title, body: t.about.pillar1Body, image: images.astrology },
    { title: t.about.pillar2Title, body: t.about.pillar2Body, image: images.chakras },
    { title: t.about.pillar3Title, body: t.about.pillar3Body, image: images.books },
  ]

  return (
    <Section id="about" tone="light" className="!pt-24 md:!pt-32">
      <Reveal>
        <SectionHeader title={t.about.heading} subtitle={t.about.intro} />
      </Reveal>

      <div className="grid md:grid-cols-3 gap-5">
        {pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.1}>
            <article className="group relative min-h-[24rem] md:min-h-[28rem] overflow-hidden rounded-2xl">
              <Media src={pillar.image} className="absolute inset-0" imgClassName="group-hover:scale-105" veil="bottom" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 z-[2]">
                <p className="label-mono mb-2 text-orange-soft">0{i + 1}</p>
                <h3 className={`font-display text-3xl text-cream ${isHi ? 'font-hindi' : ''}`}>{pillar.title}</h3>
                <p className={`mt-2 text-sm text-peach/90 ${isHi ? 'font-hindi' : ''}`}>{pillar.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 md:mt-24 grid lg:grid-cols-12 gap-8 items-center rounded-3xl bg-mist/70 border border-sage/30 p-5 md:p-8">
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-2 rounded-2xl bg-orange/15 blur-md" />
          <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-[var(--shadow-lift)]">
            <img src={images.founder} alt="Pt. Dev Tiwari" className="h-full w-full object-cover object-top" />
          </div>
        </div>
        <div className="lg:col-span-7 md:pl-4">
          <p className="label-mono mb-3">Pt. Dev Tiwari</p>
          <h3 className={`font-display text-3xl md:text-4xl text-ink text-balance ${isHi ? 'font-hindi' : ''}`}>
            {t.about.founderHeading}
          </h3>
          <p className={`mt-5 text-base md:text-lg leading-relaxed text-stone ${isHi ? 'font-hindi' : ''}`}>
            {t.about.founderBody}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {t.about.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full border border-orange/25 bg-paper px-3.5 py-1.5 text-xs text-ink-soft ${isHi ? 'font-hindi' : 'tracking-wide'}`}
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            to="/about"
            className="inline-block mt-8 text-sm tracking-[0.14em] uppercase text-orange border-b border-leaf/60 pb-1 hover:text-orange-deep"
          >
            {t.common.learnMore}
          </Link>
        </div>
      </Reveal>
    </Section>
  )
}
