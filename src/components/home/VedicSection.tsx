import { Link } from 'react-router-dom'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { vedicServices } from '@/data/vedic'
import { useLanguage } from '@/context/LanguageContext'
import { whatsappUrl } from '@/lib/utils'

export function VedicSection() {
  const { t, lang, isHi } = useLanguage()

  return (
    <Section id="vedic" tone="sand">
      <Reveal>
        <SectionHeader title={t.vedic.heading} subtitle={t.vedic.subtitle} />
      </Reveal>

      <div className="space-y-16 md:space-y-24">
        {vedicServices.map((service, index) => {
          const reverse = index % 2 === 1
          const wa = whatsappUrl(
            lang === 'hi'
              ? `नमस्ते, मैं ${service.titleHi} परामर्श के बारे में जानकारी चाहता/चाहती हूँ।`
              : `Namaste, I would like to book a ${service.titleEn} consultation.`,
          )
          return (
            <Reveal key={service.id}>
              <article
                className={`grid lg:grid-cols-2 gap-8 lg:gap-14 items-center ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img src={service.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute top-4 left-4 font-mono text-xs tracking-[0.24em] text-ivory bg-midnight/50 px-3 py-1 backdrop-blur-sm">
                    {service.number}
                  </span>
                </div>
                <div>
                  <p className="font-hindi text-gold mb-2">{service.hindiLabel}</p>
                  <h3 className={`font-display text-3xl md:text-4xl text-midnight ${isHi ? 'font-hindi' : ''}`}>
                    {lang === 'hi' ? service.titleHi : service.titleEn}
                  </h3>
                  <p className={`mt-4 text-cosmic/75 leading-relaxed ${isHi ? 'font-hindi' : ''}`}>
                    {lang === 'hi' ? service.descriptionHi : service.descriptionEn}
                  </p>
                  <ul className="mt-6 grid sm:grid-cols-2 gap-2">
                    {(lang === 'hi' ? service.servicesHi : service.servicesEn).slice(0, 6).map((item) => (
                      <li key={item} className={`text-sm text-cosmic/80 border-l border-gold/40 pl-3 ${isHi ? 'font-hindi' : ''}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <LinkButton to={wa} external variant="primary" size="sm">
                      {lang === 'hi' ? service.ctaHi : service.ctaEn}
                    </LinkButton>
                    <Link
                      to={service.path}
                      className="inline-flex items-center text-sm tracking-[0.12em] uppercase text-plum border-b border-gold/40 pb-0.5"
                    >
                      {t.common.readMore}
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>

      <div className="mt-14 text-center">
        <LinkButton to="/vedic-sciences" variant="secondary">
          {t.vedic.viewAll}
        </LinkButton>
      </div>
    </Section>
  )
}
