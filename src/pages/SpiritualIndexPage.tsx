import { images } from '@/data/images'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { useLanguage } from '@/context/LanguageContext'

const practices = [
  {
    to: '/spiritual-practices/chakras',
    titleEn: 'Seven Chakras',
    titleHi: 'सात चक्र',
    bodyEn: 'Complete learning and balancing program with meditation and bija mantras.',
    bodyHi: 'ध्यान और बीज मंत्रों के साथ पूर्ण अधिगम व संतुलन कार्यक्रम।',
    image: images.chakras,
  },
  {
    to: '/spiritual-practices/reiki',
    titleEn: 'Reiki',
    titleHi: 'रेकी',
    bodyEn: 'Complementary spiritual and relaxation practice through structured instruction.',
    bodyHi: 'संरचित निर्देशन के साथ पूरक आध्यात्मिक और विश्राम अभ्यास।',
    image: images.reiki,
  },
  {
    to: '/spiritual-practices/mantra-sadhana',
    titleEn: 'Mantra Sadhana',
    titleHi: 'मंत्र साधना',
    bodyEn: 'Pronunciation, japa, mala practice and disciplined daily routines.',
    bodyHi: 'उच्चारण, जप, माला अभ्यास और अनुशासित दैनिक दिनचर्या।',
    image: images.mantra,
  },
  {
    to: '/spiritual-practices/gayatri-sadhana',
    titleEn: 'Maa Gayatri Sadhana',
    titleHi: 'माँ गायत्री साधना',
    bodyEn: '30-day guided spiritual practice of the Gayatri Mantra.',
    bodyHi: 'गायत्री मंत्र की 30-दिवसीय निर्देशित आध्यात्मिक साधना।',
    image: images.gayatri,
  },
  {
    to: '/spiritual-practices/hanuman-sadhana',
    titleEn: 'Hanuman Sadhana',
    titleHi: 'हनुमान साधना',
    bodyEn: 'Devotion, Hanuman Chalisa tradition, mantra japa and disciplined practice.',
    bodyHi: 'भक्ति, हनुमान चालीसा परंपरा, मंत्र जप और अनुशासित अभ्यास।',
    image: images.hanuman,
  },
  {
    to: '/spiritual-practices/sadhana-paath',
    titleEn: 'Sadhana & Paath Program',
    titleHi: 'साधना व पाठ कार्यक्रम',
    bodyEn: 'Sacred scriptural recitation and daily spiritual practice.',
    bodyHi: 'पवित्र शास्त्र पाठ और दैनिक आध्यात्मिक अभ्यास।',
    image: images.sadhanaPaath,
  },
]

export function SpiritualIndexPage() {
  const { t, lang, isHi } = useLanguage()

  return (
    <>
      <Seo
        title="Spiritual Practices | Chakras, Reiki, Mantra, Gayatri & Hanuman Sadhana"
        description="Explore Seven Chakras, Reiki, Mantra Sadhana, Maa Gayatri Sadhana, Hanuman Sadhana and Sadhana & Paath at Kridha Astro Point."
        path="/spiritual-practices"
      />
      <PageHero eyebrow={t.nav.spiritual} title={t.spiritual.heading} subtitle={t.spiritual.subtitle} />
      <Section tone="light">
        <div className="grid md:grid-cols-2 gap-6">
          {practices.map((p, i) => (
            <Reveal key={p.to} delay={i * 0.05}>
              <Link to={p.to} className="group block border border-sand overflow-hidden h-full hover:border-gold/40">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h2 className={`font-display text-2xl ${isHi ? 'font-hindi' : ''}`}>
                    {lang === 'hi' ? p.titleHi : p.titleEn}
                  </h2>
                  <p className={`mt-2 text-sm text-cosmic/70 ${isHi ? 'font-hindi' : ''}`}>
                    {lang === 'hi' ? p.bodyHi : p.bodyEn}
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
