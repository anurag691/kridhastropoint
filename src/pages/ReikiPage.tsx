import { images } from '@/data/images'
import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'
import { DISCLAIMER, whatsappUrl } from '@/lib/utils'

const topics = {
  en: [
    'Introduction to Reiki',
    'Reiki Philosophy',
    'Principles of Reiki',
    'Self-Practice',
    'Guided Practice Sessions',
    'Practitioner Learning',
    'Ethical Practice',
    'Personal Reflection',
  ],
  hi: [
    'रेकी का परिचय',
    'रेकी दर्शन',
    'रेकी सिद्धांत',
    'स्व-अभ्यास',
    'निर्देशित अभ्यास सत्र',
    'प्रैक्टिशनर अधिगम',
    'नैतिक अभ्यास',
    'व्यक्तिगत चिंतन',
  ],
}

export function ReikiPage() {
  const { t, lang, isHi } = useLanguage()
  const wa = whatsappUrl(
    lang === 'hi'
      ? 'नमस्ते, मैं रेकी कार्यक्रमों के बारे में जानकारी चाहता/चाहती हूँ।'
      : 'Namaste, I would like to enquire about Reiki programs at Kridha Astro Point.',
  )

  return (
    <>
      <Seo
        title="Reiki Course Faridabad | Mindful Energy Practice"
        description="Explore Reiki as a complementary spiritual and relaxation practice through structured instruction at Kridha Astro Point."
        path="/spiritual-practices/reiki"
      />
      <PageHero
        eyebrow="Reiki"
        title={t.spiritual.reikiTitle}
        subtitle={t.spiritual.reikiBody}
        image={images.reiki}
      >
        <LinkButton to={wa} external variant="primary" className="mt-8">
          {t.spiritual.reikiCta}
        </LinkButton>
      </PageHero>
      <Section tone="light">
        <Reveal>
          <ul className="grid sm:grid-cols-2 gap-3 max-w-3xl">
            {topics[lang].map((item) => (
              <li key={item} className={`border-l border-gold/40 pl-4 ${isHi ? 'font-hindi' : ''}`}>
                {item}
              </li>
            ))}
          </ul>
          <p className={`mt-10 text-xs text-cosmic/50 max-w-3xl ${isHi ? 'font-hindi' : ''}`}>
            {DISCLAIMER[lang]}
          </p>
          <LinkButton to="/courses/reiki" variant="secondary" className="mt-8">
            {lang === 'hi' ? 'पाठ्यक्रम देखें' : 'View course'}
          </LinkButton>
        </Reveal>
      </Section>
    </>
  )
}
