import { images } from '@/data/images'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { vedicServices } from '@/data/vedic'
import { useLanguage } from '@/context/LanguageContext'

export function VedicIndexPage() {
  const { t, lang, isHi } = useLanguage()

  return (
    <>
      <Seo
        title="Vedic Sciences Consultations | Astrology, Numerology, Vastu, Palmistry"
        description="Explore Vedic astrology, numerology, Vastu Shastra, palmistry and face reading consultations at Kridha Astro Point, Greater Faridabad."
        path="/vedic-sciences"
      />
      <PageHero
        eyebrow={t.nav.vedic}
        title={t.vedic.heading}
        subtitle={t.vedic.subtitle}
        image={images.astrology}
      />
      <Section tone="light">
        <div className="grid md:grid-cols-2 gap-6">
          {vedicServices.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.06}>
              <Link
                to={service.path}
                className="group block overflow-hidden border border-sand hover:border-gold/40 transition-colors h-full"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={service.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-gold mb-2">{service.number}</p>
                  <h2 className={`font-display text-2xl text-midnight ${isHi ? 'font-hindi' : ''}`}>
                    {lang === 'hi' ? service.titleHi : service.titleEn}
                  </h2>
                  <p className="mt-2 font-hindi text-sm text-gold/80">{service.hindiLabel}</p>
                  <p className={`mt-3 text-sm text-cosmic/70 ${isHi ? 'font-hindi' : ''}`}>
                    {lang === 'hi' ? service.descriptionHi : service.descriptionEn}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
