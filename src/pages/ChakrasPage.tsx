import { images } from '@/data/images'
import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { ChakraExplorer } from '@/components/chakras/ChakraExplorer'
import { chakraModules } from '@/data/chakras'
import { useLanguage } from '@/context/LanguageContext'
import { whatsappUrl } from '@/lib/utils'

export function ChakrasPage() {
  const { t, lang, isHi } = useLanguage()
  const wa = whatsappUrl(
    lang === 'hi'
      ? 'नमस्ते, मैं सात चक्र पाठ्यक्रम के बारे में जानकारी चाहता/चाहती हूँ।'
      : 'Namaste, I would like to enquire about the Seven Chakras Course at Kridha Astro Point.',
  )

  return (
    <>
      <Seo
        title="Seven Chakras Course | Learning & Balancing Program"
        description="Discover the seven-chakra system through structured learning, meditation, bija mantras and guided visualisation at Kridha Astro Point."
        path="/spiritual-practices/chakras"
      />
      <PageHero
        eyebrow="Seven Chakras"
        title={t.spiritual.chakrasTitle}
        subtitle={t.spiritual.chakrasBody}
        image={images.chakras}
      >
        <LinkButton to={wa} external variant="primary" className="mt-8">
          {t.spiritual.chakrasCta}
        </LinkButton>
      </PageHero>

      <Section tone="sand">
        <Reveal>
          <div className="rounded-3xl border border-orange/15 bg-paper p-5 sm:p-8 shadow-[var(--shadow-lift)]">
            <ChakraExplorer />
            <p className={`mt-6 text-xs text-stone max-w-3xl ${isHi ? 'font-hindi' : ''}`}>
              {t.spiritual.chakrasNote}
            </p>
          </div>
        </Reveal>
      </Section>

      <Section tone="light">
        <Reveal>
          <h2 className={`font-display text-3xl md:text-4xl mb-8 ${isHi ? 'font-hindi' : ''}`}>
            {t.common.curriculum}
          </h2>
          <ol className="grid md:grid-cols-2 gap-4 max-w-4xl">
            {chakraModules.map((mod, i) => (
              <li key={mod.en} className={`border border-sand p-4 ${isHi ? 'font-hindi' : ''}`}>
                <span className="font-mono text-[10px] text-gold tracking-wider mr-2">0{i + 1}</span>
                {lang === 'hi' ? mod.hi : mod.en}
              </li>
            ))}
          </ol>
          <ul className={`mt-10 space-y-2 text-sm text-cosmic/70 ${isHi ? 'font-hindi' : ''}`}>
            <li>• {lang === 'hi' ? 'शुरुआती-अनुकूल पाठ्यक्रम' : 'Beginner-friendly curriculum'}</li>
            <li>• {lang === 'hi' ? 'निर्देशित अभ्यास सत्र' : 'Guided practice sessions'}</li>
            <li>• {lang === 'hi' ? 'लाइव कक्षाएँ' : 'Live classes'}</li>
            <li>• {lang === 'hi' ? 'व्यावहारिक अभ्यास' : 'Practical exercises'}</li>
            <li>• {lang === 'hi' ? 'ऑनलाइन और ऑफलाइन विकल्प — पुष्टि हेतु संपर्क' : 'Online and offline options — enquire for confirmation'}</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton to="/courses/chakras" variant="secondary">
              {lang === 'hi' ? 'पाठ्यक्रम पृष्ठ' : 'Course page'}
            </LinkButton>
            <LinkButton to={wa} external variant="primary">
              {t.gurukul.enquire}
            </LinkButton>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
