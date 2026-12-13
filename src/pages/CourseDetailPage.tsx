import { Link, Navigate, useParams } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { courses } from '@/data/courses'
import { useLanguage } from '@/context/LanguageContext'
import { whatsappUrl } from '@/lib/utils'

export function CourseDetailPage() {
  const { slug } = useParams()
  const { t, lang, isHi } = useLanguage()
  if (slug === 'astrology') return <Navigate to="/courses/basic-astrology" replace />

  const course = courses.find((c) => c.slug === slug)

  if (!course) return <Navigate to="/courses" replace />

  const title = lang === 'hi' ? course.titleHi : course.titleEn
  const short = lang === 'hi' ? course.shortHi : course.shortEn
  const curriculum = lang === 'hi' ? course.curriculumHi : course.curriculumEn
  const duration = lang === 'hi' ? course.durationHi : course.durationEn
  const mode = lang === 'hi' ? course.modeHi : course.modeEn

  const levelLabel =
    course.level === 'beginner'
      ? t.common.beginner
      : course.level === 'intermediate'
        ? t.common.intermediate
        : course.level === 'advanced'
          ? t.common.advanced
          : t.common.allLevels

  const wa = whatsappUrl(
    lang === 'hi'
      ? `नमस्ते, मैं "${course.titleHi}" पाठ्यक्रम के बारे में जानकारी चाहता/चाहती हूँ।`
      : `Namaste, I would like to enquire about the "${course.titleEn}" course at Kridha Astro Point.`,
  )

  const spiritualMap: Record<string, string> = {
    chakras: '/spiritual-practices/chakras',
    reiki: '/spiritual-practices/reiki',
    'mantra-sadhana': '/spiritual-practices/mantra-sadhana',
    'gayatri-sadhana': '/spiritual-practices/gayatri-sadhana',
    'hanuman-sadhana': '/spiritual-practices/hanuman-sadhana',
    'sadhana-paath': '/spiritual-practices/sadhana-paath',
  }

  return (
    <>
      <Seo
        title={`${course.titleEn} | Kridha Gurukul`}
        description={course.shortEn}
        path={course.detailPath}
      />
      <PageHero eyebrow={t.nav.gurukul} title={title} subtitle={short} image={course.image}>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton to={wa} external variant="primary">
            <MessageCircle className="size-4" />
            {t.gurukul.enquire}
          </LinkButton>
          {spiritualMap[course.slug] ? (
            <LinkButton to={spiritualMap[course.slug]} variant="outline-light">
              {t.common.learnMore}
            </LinkButton>
          ) : null}
        </div>
      </PageHero>
      <Section tone="light">
        <Reveal>
          <div className="grid sm:grid-cols-3 gap-4 mb-12 max-w-3xl">
            <Meta label={t.common.level} value={levelLabel} />
            {duration ? <Meta label={t.common.duration} value={duration} /> : null}
            {mode ? <Meta label={t.common.mode} value={mode} /> : null}
          </div>
          <h2 className={`font-display text-3xl mb-6 ${isHi ? 'font-hindi' : ''}`}>{t.common.curriculum}</h2>
          <ol className="grid md:grid-cols-2 gap-3 max-w-4xl">
            {curriculum.map((item, i) => (
              <li key={item} className={`border border-sand p-4 text-sm ${isHi ? 'font-hindi' : ''}`}>
                <span className="font-mono text-[10px] text-gold tracking-wider mr-2">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item}
              </li>
            ))}
          </ol>
          <p className={`mt-8 text-xs text-cosmic/50 ${isHi ? 'font-hindi' : ''}`}>{t.gurukul.note}</p>
          <Link to="/courses" className="inline-block mt-8 text-sm tracking-[0.12em] uppercase text-plum border-b border-gold/40 pb-1">
            ← {t.nav.courses}
          </Link>
        </Reveal>
      </Section>
    </>
  )
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-sand bg-sand/30 p-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold mb-1">{label}</p>
      <p className="text-sm">{value}</p>
    </div>
  )
}
