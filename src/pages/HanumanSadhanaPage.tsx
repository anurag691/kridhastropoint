import { useState } from 'react'
import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'
import { images } from '@/data/images'
import { cn, whatsappUrl } from '@/lib/utils'

const themes = {
  en: [
    'Devotion (Bhakti) and single-pointed remembrance',
    'Courage, discipline and inner strength',
    'Service (Seva) and humility in practice',
    'Hanuman Chalisa — traditional recitation',
    'Mantra japa and concentrated repetition',
    'Daily spiritual routine and consistency',
    'Guided reflection and personal discipline',
  ],
  hi: [
    'भक्ति और एकाग्र स्मरण',
    'साहस, अनुशासन और आंतरिक शक्ति',
    'सेवा और विनम्रता का अभ्यास',
    'हनुमान चालीसा — पारंपरिक पाठ',
    'मंत्र जप और एकाग्र पुनरावृत्ति',
    'दैनिक आध्यात्मिक दिनचर्या और निरंतरता',
    'निर्देशित चिंतन और व्यक्तिगत अनुशासन',
  ],
}

const curriculum = {
  en: [
    'Introduction to Hanuman Sadhana',
    'Meaning of devotion and disciplined remembrance',
    'Introduction to Hanuman Chalisa tradition',
    'Pronunciation and listening practice',
    'Japa and mala-based repetition',
    'Building a consistent daily routine',
    'Meditation alongside devotion',
    'Reflection, continuity and personal practice planning',
  ],
  hi: [
    'हनुमान साधना का परिचय',
    'भक्ति और अनुशासित स्मरण का अर्थ',
    'हनुमान चालीसा परंपरा का परिचय',
    'उच्चारण और श्रवण अभ्यास',
    'जप और माला आधारित पुनरावृत्ति',
    'नियमित दैनिक दिनचर्या का निर्माण',
    'भक्ति के साथ ध्यान',
    'चिंतन, निरंतरता और व्यक्तिगत अभ्यास योजना',
  ],
}

const faqs = [
  {
    qEn: 'What is Hanuman Sadhana at Kridha Astro Point?',
    qHi: 'कृधा एस्ट्रो पॉइंट पर हनुमान साधना क्या है?',
    aEn:
      'It is a guided spiritual practice focused on devotion, disciplined remembrance, traditional recitation such as Hanuman Chalisa study, mantra japa and daily routine — offered as educational and spiritual learning under Pt. Dev Tiwari.',
    aHi:
      'यह भक्ति, अनुशासित स्मरण, हनुमान चालीसा जैसे पारंपरिक पाठ, मंत्र जप और दैनिक दिनचर्या पर केंद्रित निर्देशित आध्यात्मिक अभ्यास है — पं. देव तिवारी के मार्गदर्शन में शैक्षिक व आध्यात्मिक अधिगम के रूप में।',
  },
  {
    qEn: 'Are fees and batch dates listed here?',
    qHi: 'क्या शुल्क और बैच तिथियाँ यहाँ दी गई हैं?',
    aEn: 'No. Please enquire via WhatsApp for confirmed fees, schedules and online/offline availability.',
    aHi: 'नहीं। पुष्ट शुल्क, समय-सारणी और ऑनलाइन/ऑफलाइन उपलब्धता हेतु व्हाट्सऐप पर संपर्क करें।',
  },
  {
    qEn: 'In which languages is guidance available?',
    qHi: 'मार्गदर्शन किन भाषाओं में उपलब्ध है?',
    aEn: 'Guidance is offered in Hindi and English.',
    aHi: 'मार्गदर्शन हिंदी और अंग्रेज़ी में उपलब्ध है।',
  },
]

export function HanumanSadhanaPage() {
  const { t, lang, isHi } = useLanguage()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const wa = whatsappUrl(
    lang === 'hi'
      ? 'नमस्ते, मैं हनुमान साधना कार्यक्रम में शामिल होना चाहता/चाहती हूँ। कृपया पुष्ट विवरण बताएँ।'
      : 'Namaste, I would like to join the Hanuman Sadhana program at Kridha Astro Point. Please share confirmed details.',
  )

  return (
    <>
      <Seo
        title="Hanuman Sadhana | Guided Devotional Practice — Kridha Astro Point"
        description="Explore Hanuman Sadhana at Kridha Astro Point — devotion, Hanuman Chalisa tradition, mantra japa and disciplined spiritual practice with Pt. Dev Tiwari in Greater Faridabad."
        path="/spiritual-practices/hanuman-sadhana"
      />
      <PageHero
        eyebrow="Hanuman Sadhana"
        title={t.spiritual.hanumanTitle}
        hindi={t.spiritual.hanumanHi}
        subtitle={t.spiritual.hanumanBody}
        image={images.hanuman}
      >
        <LinkButton to={wa} external variant="primary" className="mt-8">
          {t.spiritual.hanumanCta}
        </LinkButton>
      </PageHero>

      <Section tone="light">
        <Reveal className="max-w-3xl">
          <p className={`leading-relaxed text-stone ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi'
              ? 'हनुमान साधना भक्ति, साहस, सेवा और अनुशासित स्मरण की पारंपरिक आध्यात्मिक धारा है। कृधा एस्ट्रो पॉइंट पर यह कार्यक्रम हनुमान चालीसा परंपरा, मंत्र जप, दैनिक दिनचर्या और निर्देशित चिंतन के माध्यम से संरचित अधिगम प्रदान करता है। शुल्क, दीक्षा या विशिष्ट अनुष्ठान निर्देश यहाँ आविष्कृत नहीं हैं — पुष्टि हेतु संपर्क करें।'
              : 'Hanuman Sadhana is a traditional spiritual path of devotion, courage, service and disciplined remembrance. At Kridha Astro Point, this program offers structured learning through the Hanuman Chalisa tradition, mantra japa, daily routine and guided reflection. Fees, initiation requirements and specific ritual instructions are not invented here — please contact for confirmation.'}
          </p>
        </Reveal>

        <Reveal className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: lang === 'hi' ? 'मार्गदर्शन' : 'Guidance', value: 'Pt. Dev Tiwari' },
            {
              label: lang === 'hi' ? 'भाषा' : 'Language',
              value: lang === 'hi' ? 'हिंदी और अंग्रेज़ी' : 'Hindi & English',
            },
            {
              label: lang === 'hi' ? 'माध्यम' : 'Mode',
              value: lang === 'hi' ? 'ऑनलाइन/ऑफलाइन — पुष्टि हेतु संपर्क' : 'Online/Offline — enquire',
            },
            {
              label: lang === 'hi' ? 'स्वरूप' : 'Format',
              value: lang === 'hi' ? 'संरचित अधिगम और निर्देशित अभ्यास' : 'Structured learning & guided practice',
            },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-sage/35 bg-mist/50 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange mb-2">{item.label}</p>
              <p className={`text-sm ${isHi ? 'font-hindi' : ''}`}>{item.value}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section tone="mist">
        <Reveal>
          <h2 className={`font-display text-3xl md:text-4xl mb-8 ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi' ? 'साधना के मुख्य अंग' : 'Core elements of the practice'}
          </h2>
          <ul className="grid sm:grid-cols-2 gap-3 max-w-4xl">
            {themes[lang].map((item) => (
              <li
                key={item}
                className={`rounded-xl border border-orange/20 bg-paper px-4 py-3 border-l-4 border-l-orange ${isHi ? 'font-hindi' : ''}`}
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section tone="dark">
        <Reveal>
          <h2 className={`font-display text-3xl md:text-4xl text-cream mb-8 ${isHi ? 'font-hindi' : ''}`}>
            {t.common.curriculum}
          </h2>
          <ol className="grid md:grid-cols-2 gap-3 max-w-4xl">
            {curriculum[lang].map((item, i) => (
              <li key={item} className={`border border-peach/15 bg-white/5 p-4 text-sm text-peach/90 ${isHi ? 'font-hindi' : ''}`}>
                <span className="font-mono text-[10px] text-orange tracking-wider mr-2">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item}
              </li>
            ))}
          </ol>
          <p className={`mt-8 text-xs text-peach/50 max-w-3xl ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi'
              ? 'यह पारंपरिक भक्ति और आध्यात्मिक अधिगम के रूप में प्रस्तुत है। चिकित्सा या गारंटीकृत परिणामों का दावा नहीं किया जाता।'
              : 'Presented as traditional devotion and spiritual learning. No medical claims or guaranteed outcomes are made.'}
          </p>
        </Reveal>
      </Section>

      <Section tone="sand">
        <div className="grid lg:grid-cols-2 gap-10">
          <Reveal>
            <h2 className={`font-display text-3xl mb-6 ${isHi ? 'font-hindi' : ''}`}>FAQ</h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={faq.qEn} className="rounded-xl border border-sage/30 bg-paper">
                  <button
                    type="button"
                    className={`w-full text-left px-4 py-3 font-display text-lg ${isHi ? 'font-hindi' : ''}`}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {lang === 'hi' ? faq.qHi : faq.qEn}
                  </button>
                  {openFaq === i ? (
                    <p className={cn('px-4 pb-4 text-sm text-stone', isHi && 'font-hindi')}>
                      {lang === 'hi' ? faq.aHi : faq.aEn}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-3xl min-h-[18rem]">
              <img src={images.hanuman} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-ink/20" />
              <div className="relative z-[1] p-8 flex h-full min-h-[18rem] flex-col justify-end">
                <p className={`text-peach/90 mb-6 ${isHi ? 'font-hindi' : ''}`}>
                  {lang === 'hi'
                    ? 'हनुमान साधना में रुचि है? उपलब्धता और पुष्ट विवरण के लिए व्हाट्सऐप पर जुड़ें।'
                    : 'Interested in Hanuman Sadhana? Connect on WhatsApp for availability and confirmed details.'}
                </p>
                <LinkButton to={wa} external variant="primary">
                  {t.spiritual.hanumanCta}
                </LinkButton>
                <LinkButton to="/courses/hanuman-sadhana" variant="outline-light" className="mt-3">
                  {lang === 'hi' ? 'पाठ्यक्रम पृष्ठ' : 'Course page'}
                </LinkButton>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
