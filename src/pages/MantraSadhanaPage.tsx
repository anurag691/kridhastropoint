import { images } from '@/data/images'
import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'
import { whatsappUrl } from '@/lib/utils'

const topics = {
  en: [
    'Introduction to Mantra',
    'Mantra Meaning and Significance',
    'Japa Practices',
    'Mala-Based Repetition',
    'Meditation and Concentration',
    'Daily Practice Structure',
    'Traditional Sadhana Guidance',
  ],
  hi: [
    'मंत्र का परिचय',
    'मंत्र अर्थ और महत्व',
    'जप अभ्यास',
    'माला आधारित पुनरावृत्ति',
    'ध्यान और एकाग्रता',
    'दैनिक अभ्यास संरचना',
    'पारंपरिक साधना मार्गदर्शन',
  ],
}

export function MantraSadhanaPage() {
  const { t, lang, isHi } = useLanguage()
  const wa = whatsappUrl(
    lang === 'hi'
      ? 'नमस्ते, मैं मंत्र साधना के बारे में जानकारी चाहता/चाहती हूँ।'
      : 'Namaste, I would like to enquire about Mantra Sadhana at Kridha Astro Point.',
  )

  return (
    <>
      <Seo
        title="Mantra Sadhana Classes | Guided Spiritual Practice"
        description="Explore traditional mantra practices through pronunciation, japa, mala practice and disciplined routines at Kridha Astro Point."
        path="/spiritual-practices/mantra-sadhana"
      />
      <PageHero
        eyebrow="Mantra Sadhana"
        title={t.spiritual.mantraTitle}
        subtitle={t.spiritual.mantraBody}
        image={images.mantra}
      >
        <LinkButton to={wa} external variant="primary" className="mt-8">
          {t.spiritual.mantraCta}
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
          <LinkButton to="/courses/mantra-sadhana" variant="secondary" className="mt-8">
            {lang === 'hi' ? 'कार्यक्रम पृष्ठ' : 'Program page'}
          </LinkButton>
        </Reveal>
      </Section>
    </>
  )
}
