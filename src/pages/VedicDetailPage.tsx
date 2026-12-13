import { Navigate, useParams } from 'react-router-dom'
import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { vedicServices } from '@/data/vedic'
import { useLanguage } from '@/context/LanguageContext'
import { DISCLAIMER, whatsappUrl } from '@/lib/utils'

export function VedicDetailPage() {
  const { slug } = useParams()
  const { lang, isHi } = useLanguage()
  const service = vedicServices.find((s) => s.slug === slug)

  if (!service) return <Navigate to="/vedic-sciences" replace />

  const title = lang === 'hi' ? service.titleHi : service.titleEn
  const description = lang === 'hi' ? service.descriptionHi : service.descriptionEn
  const services = lang === 'hi' ? service.servicesHi : service.servicesEn
  const cta = lang === 'hi' ? service.ctaHi : service.ctaEn
  const wa = whatsappUrl(
    lang === 'hi'
      ? `नमस्ते, मैं ${service.titleHi} परामर्श बुक करना चाहता/चाहती हूँ।`
      : `Namaste, I would like to book a ${service.titleEn} consultation at Kridha Astro Point.`,
  )

  return (
    <>
      <Seo
        title={`${service.titleEn} Consultation Faridabad | Kridha Astro Point`}
        description={service.descriptionEn}
        path={service.path}
      />
      <PageHero
        eyebrow={service.number}
        title={title}
        hindi={service.hindiLabel}
        subtitle={description}
        image={service.image}
      >
        <LinkButton to={wa} external variant="primary" className="mt-8">
          {cta}
        </LinkButton>
      </PageHero>
      <Section tone="light">
        <Reveal>
          <h2 className={`font-display text-3xl mb-6 ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi' ? 'सेवाएँ' : 'Services'}
          </h2>
          <ul className="grid sm:grid-cols-2 gap-3 max-w-3xl">
            {services.map((item) => (
              <li key={item} className={`border-l border-gold/40 pl-4 text-cosmic/80 ${isHi ? 'font-hindi' : ''}`}>
                {item}
              </li>
            ))}
          </ul>
          <p className={`mt-10 text-xs text-cosmic/50 max-w-3xl ${isHi ? 'font-hindi' : ''}`}>
            {DISCLAIMER[lang]}
          </p>
        </Reveal>
      </Section>
    </>
  )
}
