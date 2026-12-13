import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import type { Course } from '@/data/courses'
import { useLanguage } from '@/context/LanguageContext'
import { LinkButton } from '@/components/ui/Button'
import { Media } from '@/components/ui/Media'
import { whatsappUrl } from '@/lib/utils'

export function CourseCard({ course }: { course: Course }) {
  const { lang, t, isHi } = useLanguage()
  const title = lang === 'hi' ? course.titleHi : course.titleEn
  const short = lang === 'hi' ? course.shortHi : course.shortEn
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

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-orange/20 bg-paper shadow-[var(--shadow-lift)] transition-all duration-500 hover:-translate-y-1.5 hover:border-orange/45 hover:shadow-[var(--shadow-soft)]">
      <Link to={course.detailPath} className="relative aspect-[16/11] overflow-hidden block">
        <Media src={course.image} className="absolute inset-0" imgClassName="group-hover:scale-110" veil="bottom" />
        <span className="absolute bottom-3 left-3 z-[2] rounded-full font-mono text-[10px] uppercase tracking-[0.2em] text-cream bg-orange/85 px-3 py-1">
          {levelLabel}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className={`font-display text-2xl text-ink leading-snug ${isHi ? 'font-hindi' : ''}`}>
          <Link to={course.detailPath} className="hover:text-orange transition-colors">
            {title}
          </Link>
        </h3>
        <p className={`mt-3 text-sm leading-relaxed text-stone flex-1 ${isHi ? 'font-hindi' : ''}`}>{short}</p>
        <div className="mt-4 space-y-1.5 text-xs text-stone">
          {duration ? (
            <p>
              <span className="font-mono uppercase tracking-wider text-orange mr-2">{t.common.duration}</span>
              {duration}
            </p>
          ) : null}
          {mode ? (
            <p>
              <span className="font-mono uppercase tracking-wider text-leaf mr-2">{t.common.mode}</span>
              {mode}
            </p>
          ) : null}
        </div>
        <div className="mt-5 flex flex-col gap-2">
          <LinkButton to={course.detailPath} variant="secondary" size="sm" className="w-full">
            {t.gurukul.viewCurriculum}
          </LinkButton>
          <LinkButton to={wa} external variant="ghost" size="sm" className="w-full border border-orange/25">
            <MessageCircle className="size-3.5 text-orange" />
            {t.gurukul.enquire}
          </LinkButton>
        </div>
      </div>
    </article>
  )
}
