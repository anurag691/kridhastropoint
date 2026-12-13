import { images } from '@/data/images'
import { useState } from 'react'
import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'
import { cn, whatsappUrl } from '@/lib/utils'

const weeks = [
  {
    en: {
      title: 'Week 1 — Introduction & Preparation',
      items: [
        'Introduction to Gayatri Sadhana',
        'Meaning of the mantra',
        'Pronunciation and listening practice',
        'Establishing a consistent routine',
      ],
    },
    hi: {
      title: 'सप्ताह 1 — परिचय और तैयारी',
      items: [
        'गायत्री साधना का परिचय',
        'मंत्र का अर्थ',
        'उच्चारण और श्रवण अभ्यास',
        'नियमित दिनचर्या की स्थापना',
      ],
    },
  },
  {
    en: {
      title: 'Week 2 — Japa & Discipline',
      items: [
        'Guided mantra repetition',
        'Mala-based practice',
        'Understanding Sandhya timings',
        'Developing concentration',
      ],
    },
    hi: {
      title: 'सप्ताह 2 — जप और अनुशासन',
      items: [
        'निर्देशित मंत्र जप',
        'माला आधारित अभ्यास',
        'संध्या समय की समझ',
        'एकाग्रता का विकास',
      ],
    },
  },
  {
    en: {
      title: 'Week 3 — Meditation & Contemplation',
      items: [
        'Meditation alongside mantra practice',
        'Reflection on wisdom and illumination',
        'Building consistency',
        'Guided spiritual sessions',
      ],
    },
    hi: {
      title: 'सप्ताह 3 — ध्यान और चिंतन',
      items: [
        'मंत्र अभ्यास के साथ ध्यान',
        'ज्ञान और प्रकाश पर चिंतन',
        'निरंतरता का निर्माण',
        'निर्देशित आध्यात्मिक सत्र',
      ],
    },
  },
  {
    en: {
      title: 'Week 4 — Integration & Continuation',
      items: [
        'Reviewing the complete practice',
        'Maintaining daily discipline',
        'Understanding traditional observances',
        'Planning continued personal practice',
      ],
    },
    hi: {
      title: 'सप्ताह 4 — एकीकरण और निरंतरता',
      items: [
        'पूर्ण अभ्यास की समीक्षा',
        'दैनिक अनुशासन बनाए रखना',
        'पारंपरिक अनुष्ठानों की समझ',
        'व्यक्तिगत अभ्यास की निरंतरता',
      ],
    },
  },
]

const checklist = {
  en: ['Morning Sandhya / japa', 'Midday or evening practice', 'Quiet contemplation', 'Journal reflection'],
  hi: ['प्रातः संध्या / जप', 'मध्यान्ह या सायं अभ्यास', 'मौन चिंतन', 'डायरी चिंतन'],
}

const gayatriFaqs = [
  {
    qEn: 'What is the duration?',
    qHi: 'अवधि क्या है?',
    aEn: 'The guided program is structured as one month (30 days). Contact us for confirmed batch details.',
    aHi: 'निर्देशित कार्यक्रम एक माह (30 दिन) की संरचना है। पुष्ट बैच विवरण हेतु संपर्क करें।',
  },
  {
    qEn: 'In which languages is guidance available?',
    qHi: 'मार्गदर्शन किन भाषाओं में उपलब्ध है?',
    aEn: 'Guidance is offered in Hindi and English under Pt. Dev Tiwari.',
    aHi: 'पं. देव तिवारी के मार्गदर्शन में हिंदी और अंग्रेज़ी में उपलब्ध।',
  },
  {
    qEn: 'Are fees and batch dates listed here?',
    qHi: 'क्या शुल्क और बैच तिथियाँ यहाँ सूचीबद्ध हैं?',
    aEn: 'No. Please enquire via WhatsApp for confirmed fees, schedules and online/offline availability.',
    aHi: 'नहीं। पुष्ट शुल्क, समय-सारणी और ऑनलाइन/ऑफलाइन उपलब्धता हेतु व्हाट्सऐप पर पूछें।',
  },
]

export function GayatriSadhanaPage() {
  const { t, lang, isHi } = useLanguage()
  const [checks, setChecks] = useState<Record<number, boolean>>({})
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const wa = whatsappUrl(
    lang === 'hi'
      ? 'नमस्ते, मैं माँ गायत्री साधना — एक माह कार्यक्रम में शामिल होना चाहता/चाहती हूँ। कृपया पुष्ट विवरण बताएँ।'
      : 'Namaste, I would like to join the Maa Gayatri Sadhana — 1 Month program. Please share confirmed details.',
  )

  return (
    <>
      <Seo
        title="Maa Gayatri Sadhana — 30-Day Guided Spiritual Practice"
        description="Join the one-month Maa Gayatri Sadhana at Kridha Astro Point — mantra meaning, Sandhya practice, japa, meditation and guided reflection with Pt. Dev Tiwari."
        path="/spiritual-practices/gayatri-sadhana"
      />
      <PageHero
        eyebrow="Gayatri Sadhana"
        title={t.spiritual.gayatriTitle}
        hindi={t.spiritual.gayatriHi}
        image={images.gayatri}
      >
        <LinkButton to={wa} external variant="primary" className="mt-8">
          {t.spiritual.gayatriCta}
        </LinkButton>
      </PageHero>

      <Section tone="light">
        <Reveal className="max-w-3xl">
          <p className={`leading-relaxed text-cosmic/80 ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi'
              ? 'गायत्री साधना गायत्री मंत्र के जप और चिंतन पर आधारित एक अनुशासित आध्यात्मिक अभ्यास है — ऋग्वेद और ऋषि विश्वामित्र से जुड़ा 24-अक्षरी वैदिक मंत्र, जो बुद्धि (धी) के प्रकाश, ज्ञान और आंतरिक स्पष्टता की प्रार्थना है। हिंदू परंपरा में माँ गायत्री को वेदमाता कहा जाता है।'
              : 'Gayatri Sadhana is a disciplined spiritual practice involving the chanting and contemplation of the Gayatri Mantra, a sacred 24-syllable Vedic hymn traditionally associated with the Rig Veda and Sage Vishwamitra. The mantra is a prayer for illumination of the intellect (Dhi), wisdom and inner clarity. In Hindu tradition, Maa Gayatri is revered as Vedamata, the Mother of the Vedas.'}
          </p>
        </Reveal>

        <Reveal className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: lang === 'hi' ? 'अवधि' : 'Duration', value: lang === 'hi' ? '1 माह' : '1 Month' },
            {
              label: lang === 'hi' ? 'माध्यम' : 'Mode',
              value: lang === 'hi' ? 'ऑनलाइन/ऑफलाइन — पुष्टि हेतु संपर्क' : 'Online/Offline — enquire',
            },
            { label: lang === 'hi' ? 'भाषा' : 'Language', value: lang === 'hi' ? 'हिंदी और अंग्रेज़ी' : 'Hindi & English' },
            { label: lang === 'hi' ? 'मार्गदर्शन' : 'Guidance', value: 'Pt. Dev Tiwari' },
          ].map((item) => (
            <div key={item.label} className="border border-sand bg-sand/30 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold mb-2">{item.label}</p>
              <p className={`text-sm ${isHi ? 'font-hindi' : ''}`}>{item.value}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section tone="dark">
        <Reveal>
          <h2 className={`font-display text-3xl md:text-4xl text-ivory mb-10 ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi' ? '30-दिवसीय संरचना' : '30-Day Structure'}
          </h2>
          <div className="relative space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-gold/30">
            {weeks.map((week, i) => {
              const content = week[lang]
              return (
                <div key={content.title} className="relative pl-10">
                  <span className="absolute left-0 top-1 size-6 rounded-full border border-gold bg-midnight flex items-center justify-center font-mono text-[10px] text-gold">
                    {i + 1}
                  </span>
                  <h3 className={`font-display text-2xl text-champagne ${isHi ? 'font-hindi' : ''}`}>{content.title}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {content.items.map((item) => (
                      <li key={item} className={`text-sm text-champagne/70 ${isHi ? 'font-hindi' : ''}`}>
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </Reveal>
      </Section>

      <Section tone="sand">
        <div className="grid lg:grid-cols-2 gap-10">
          <Reveal>
            <h2 className={`font-display text-3xl mb-6 ${isHi ? 'font-hindi' : ''}`}>
              {lang === 'hi' ? 'दैनिक अभ्यास चेकलिस्ट' : 'Daily Practice Checklist'}
            </h2>
            <ul className="space-y-3">
              {checklist[lang].map((item, i) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => setChecks((c) => ({ ...c, [i]: !c[i] }))}
                    className={cn(
                      'w-full flex items-center justify-between border px-4 py-3 text-left text-sm',
                      checks[i] ? 'border-sage bg-sage/10' : 'border-sand bg-ivory',
                      isHi && 'font-hindi',
                    )}
                  >
                    {item}
                    <span className="font-mono text-[10px] text-gold">{checks[i] ? '✓' : '○'}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className={`mt-4 text-xs text-cosmic/50 ${isHi ? 'font-hindi' : ''}`}>
              {lang === 'hi'
                ? 'यह वैकल्पिक व्यक्तिगत ट्रैकर है। शुल्क, दीक्षा या विशिष्ट अनुष्ठान निर्देश यहाँ आविष्कृत नहीं हैं — पुष्टि हेतु संपर्क करें।'
                : 'Optional personal tracker. Fees, initiation requirements and specific ritual instructions are not invented here — please contact for confirmation.'}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className={`font-display text-3xl mb-6 ${isHi ? 'font-hindi' : ''}`}>FAQ</h2>
            <div className="space-y-3">
              {gayatriFaqs.map((faq, i) => (
                <div key={faq.qEn} className="border border-sand bg-ivory">
                  <button
                    type="button"
                    className={`w-full text-left px-4 py-3 font-display text-lg ${isHi ? 'font-hindi' : ''}`}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {lang === 'hi' ? faq.qHi : faq.qEn}
                  </button>
                  {openFaq === i ? (
                    <p className={`px-4 pb-4 text-sm text-cosmic/70 ${isHi ? 'font-hindi' : ''}`}>
                      {lang === 'hi' ? faq.aHi : faq.aEn}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
            <LinkButton to={wa} external variant="primary" className="mt-8">
              {t.spiritual.gayatriCta}
            </LinkButton>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
