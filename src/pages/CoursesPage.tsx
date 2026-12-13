import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { CourseDirectory } from '@/components/courses/CourseDirectory'
import { useLanguage } from '@/context/LanguageContext'

export function CoursesPage() {
  const { t, isHi } = useLanguage()

  return (
    <>
      <Seo
        title="Courses & Programs | Kridha Gurukul Learning Academy"
        description="Browse astrology, numerology, Vastu, palmistry, Seven Chakras, Reiki, Mantra and Gayatri Sadhana courses at Kridha Gurukul, Faridabad."
        path="/courses"
      />
      <PageHero
        eyebrow={t.nav.gurukul}
        title={t.gurukul.heading}
        subtitle={t.gurukul.subtitle}
      />
      <Section id="gurukul" tone="light">
        <Reveal>
          <CourseDirectory />
        </Reveal>
        <Reveal className="mt-12 border border-sand bg-sand/30 p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold mb-4">{t.gurukul.methodology}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.gurukul.features.map((f) => (
              <p key={f} className={`text-sm border-l border-gold/40 pl-3 ${isHi ? 'font-hindi' : ''}`}>
                {f}
              </p>
            ))}
          </div>
          <p className={`mt-6 text-xs text-cosmic/50 ${isHi ? 'font-hindi' : ''}`}>{t.gurukul.note}</p>
        </Reveal>
      </Section>
    </>
  )
}
