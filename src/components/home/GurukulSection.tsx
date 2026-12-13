import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { CourseCard } from '@/components/courses/CourseCard'
import { LinkButton } from '@/components/ui/Button'
import { courses } from '@/data/courses'
import { useLanguage } from '@/context/LanguageContext'
import { images } from '@/data/images'

export function GurukulSection() {
  const { t, isHi } = useLanguage()

  return (
    <Section id="gurukul" tone="light" className="!py-24 md:!py-32">
      <Reveal className="relative mb-14 overflow-hidden min-h-[16rem] md:min-h-[18rem] rounded-3xl">
        <Media src={images.yogaStudio} className="absolute inset-0" veil="side" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 to-orange/30" />
        <div className="relative z-[2] p-8 md:p-12 max-w-2xl">
          <p className="label-mono mb-3 text-orange-soft">Kridha Gurukul</p>
          <h2 className={`font-display text-3xl md:text-5xl text-cream ${isHi ? 'font-hindi' : ''}`}>
            {t.gurukul.heading}
          </h2>
          <p className={`mt-4 text-peach/90 ${isHi ? 'font-hindi' : ''}`}>{t.gurukul.subtitle}</p>
        </div>
      </Reveal>

      <div className="flex flex-wrap justify-center gap-5 md:gap-6">
        {courses.map((course, i) => (
          <Reveal
            key={course.id}
            delay={i * 0.04}
            className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.875rem)] xl:w-[calc(25%-1.125rem)]"
          >
            <CourseCard course={course} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 rounded-3xl border border-sage/40 bg-mist/60 p-8 md:p-10">
        <p className="label-mono mb-5">{t.gurukul.methodology}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.gurukul.features.map((feature) => (
            <p key={feature} className={`border-l-4 border-orange/60 pl-4 text-sm text-ink-soft ${isHi ? 'font-hindi' : ''}`}>
              {feature}
            </p>
          ))}
        </div>
        <p className={`mt-6 text-xs text-stone ${isHi ? 'font-hindi' : ''}`}>{t.gurukul.note}</p>
        <LinkButton to="/courses" variant="primary" className="mt-8">
          {t.nav.courses}
        </LinkButton>
      </Reveal>
    </Section>
  )
}
