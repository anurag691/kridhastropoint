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
    'Shuchi & Shuddhi — physical and mental purity',
    'Asana & Disha — sacred seating and direction',
    'Sankalpa — sacred intention and resolution',
    'Pustak Puja — reverence to holy text',
    'Uchcharana — correct phonetics and rhythm',
    'Japa & Dhyana — mantra and absorption',
    'Arati & Samarpan — gratitude and dedication',
    'Key Paath — Hanuman Chalisa, Sundarkand, Durga Saptashati, Gita & Stotras',
    'Nitya, Samputit and Akhand Paath',
  ],
  hi: [
    'शुचि व शुद्धि — शारीरिक और मानसिक शुद्धता',
    'आसन व दिशा — पवित्र आसन और दिशा',
    'संकल्प — पवित्र संकल्प और निश्चय',
    'पुस्तक पूजा — पवित्र ग्रंथ का सम्मान',
    'उच्चारण — सही ध्वनि और लय',
    'जप व ध्यान — मंत्र और एकाग्रता',
    'आरती व समर्पण — कृतज्ञता और समर्पण',
    'मुख्य पाठ — हनुमान चालीसा, सुंदरकांड, दुर्गा सप्तशती, गीता व स्तोत्र',
    'नित्य, संपुटित और अखंड पाठ',
  ],
}

export function SadhanaPaathPage() {
  const { t, lang, isHi } = useLanguage()
  const wa = whatsappUrl(
    lang === 'hi'
      ? 'नमस्ते, मैं साधना व पाठ कार्यक्रम के बारे में जानकारी चाहता/चाहती हूँ।'
      : 'Namaste, I would like to enquire about the Sadhana & Paath Program at Kridha Astro Point.',
  )

  return (
    <>
      <Seo
        title="Sadhana & Paath Program | Sacred Recitation & Daily Practice"
        description="Sacred scriptural recitation and daily spiritual practice — purity, sankalpa, paath and arati at Kridha Astro Point."
        path="/spiritual-practices/sadhana-paath"
      />
      <PageHero
        eyebrow="Sadhana & Paath Program"
        title={t.spiritual.sadhanaTitle}
        subtitle={t.spiritual.sadhanaBody}
        hindi={lang === 'hi' ? 'पवित्र शास्त्र पाठ एवं दैनिक आध्यात्मिक अभ्यास' : undefined}
        image={images.sadhanaPaath}
      >
        <LinkButton to={wa} external variant="primary" className="mt-8">
          {t.spiritual.sadhanaCta}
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
          <LinkButton to="/courses/sadhana-paath" variant="secondary" className="mt-8">
            {lang === 'hi' ? 'कार्यक्रम पृष्ठ' : 'Program page'}
          </LinkButton>
        </Reveal>
      </Section>
    </>
  )
}
