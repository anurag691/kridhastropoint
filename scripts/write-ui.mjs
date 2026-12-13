import fs from 'fs'

fs.writeFileSync(
  'src/components/home/FounderSection.tsx',
  `import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { useLanguage } from '@/context/LanguageContext'
import { images } from '@/data/images'

export function FounderSection() {
  const { t, isHi } = useLanguage()

  return (
    <Section id="founder" tone="mist" className="!py-24 md:!py-32">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[1.5rem] bg-gradient-to-br from-orange/30 to-sage/40 blur-md" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-orange/20 shadow-[var(--shadow-soft)]">
              <img src={images.founder} alt="Dr. Dev Tiwari" className="h-full w-full object-cover object-top" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Media src={images.templeLight} className="aspect-[4/3] rounded-xl overflow-hidden" />
            <Media src={images.forestLight} className="aspect-[4/3] rounded-xl overflow-hidden" />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <p className="label-mono mb-4">{t.founder.role}</p>
          <h2 className={\`font-display text-4xl md:text-5xl text-ink \${isHi ? 'font-hindi' : ''}\`}>
            {t.founder.heading}
          </h2>
          <p className={\`mt-6 text-lg text-stone leading-relaxed \${isHi ? 'font-hindi' : ''}\`}>{t.founder.body}</p>
          <blockquote
            className={\`mt-8 border-l-4 border-orange pl-5 font-display text-2xl md:text-3xl text-grove leading-snug \${isHi ? 'font-hindi' : 'italic'}\`}
          >
            {t.founder.philosophy}
          </blockquote>
          <ul className="mt-8 grid sm:grid-cols-2 gap-3">
            {t.founder.points.map((point) => (
              <li
                key={point}
                className={\`text-sm text-ink-soft border border-sage/40 bg-paper px-4 py-3 rounded-xl \${isHi ? 'font-hindi' : ''}\`}
              >
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
`,
)

fs.writeFileSync(
  'src/components/home/AboutSection.tsx',
  `import { Link } from 'react-router-dom'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { useLanguage } from '@/context/LanguageContext'
import { images } from '@/data/images'

export function AboutSection() {
  const { t, isHi } = useLanguage()
  const pillars = [
    { title: t.about.pillar1Title, body: t.about.pillar1Body, image: images.cosmos },
    { title: t.about.pillar2Title, body: t.about.pillar2Body, image: images.meditation },
    { title: t.about.pillar3Title, body: t.about.pillar3Body, image: images.forestLight },
  ]

  return (
    <Section id="about" tone="light" className="!pt-24 md:!pt-32">
      <Reveal>
        <SectionHeader title={t.about.heading} subtitle={t.about.intro} />
      </Reveal>

      <div className="grid md:grid-cols-3 gap-5">
        {pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.1}>
            <article className="group relative min-h-[24rem] md:min-h-[28rem] overflow-hidden rounded-2xl">
              <Media src={pillar.image} className="absolute inset-0" imgClassName="group-hover:scale-105" veil="bottom" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 z-[2]">
                <p className="label-mono mb-2 text-orange-soft">0{i + 1}</p>
                <h3 className={\`font-display text-3xl text-cream \${isHi ? 'font-hindi' : ''}\`}>{pillar.title}</h3>
                <p className={\`mt-2 text-sm text-peach/90 \${isHi ? 'font-hindi' : ''}\`}>{pillar.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 md:mt-24 grid lg:grid-cols-12 gap-8 items-center rounded-3xl bg-mist/70 border border-sage/30 p-5 md:p-8">
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-2 rounded-2xl bg-orange/15 blur-md" />
          <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-[var(--shadow-lift)]">
            <img src={images.founder} alt="Dr. Dev Tiwari" className="h-full w-full object-cover object-top" />
          </div>
        </div>
        <div className="lg:col-span-7 md:pl-4">
          <p className="label-mono mb-3">Dr. Dev Tiwari</p>
          <h3 className={\`font-display text-3xl md:text-4xl text-ink text-balance \${isHi ? 'font-hindi' : ''}\`}>
            {t.about.founderHeading}
          </h3>
          <p className={\`mt-5 text-base md:text-lg leading-relaxed text-stone \${isHi ? 'font-hindi' : ''}\`}>
            {t.about.founderBody}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {t.about.tags.map((tag) => (
              <span
                key={tag}
                className={\`rounded-full border border-orange/25 bg-paper px-3.5 py-1.5 text-xs text-ink-soft \${isHi ? 'font-hindi' : 'tracking-wide'}\`}
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            to="/about"
            className="inline-block mt-8 text-sm tracking-[0.14em] uppercase text-orange border-b border-leaf/60 pb-1 hover:text-orange-deep"
          >
            {t.common.learnMore}
          </Link>
        </div>
      </Reveal>
    </Section>
  )
}
`,
)

fs.writeFileSync(
  'src/components/courses/CourseCard.tsx',
  `import { Link } from 'react-router-dom'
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
      ? \`नमस्ते, मैं "\${course.titleHi}" पाठ्यक्रम के बारे में जानकारी चाहता/चाहती हूँ।\`
      : \`Namaste, I would like to enquire about the "\${course.titleEn}" course at Kridha Astro Point.\`,
  )

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sage/35 bg-paper shadow-[var(--shadow-lift)] transition-all duration-500 hover:-translate-y-1.5 hover:border-orange/35 hover:shadow-[var(--shadow-soft)]">
      <Link to={course.detailPath} className="relative aspect-[16/11] overflow-hidden block">
        <Media src={course.image} className="absolute inset-0" imgClassName="group-hover:scale-110" veil="bottom" />
        <span className="absolute bottom-3 left-3 z-[2] rounded-full font-mono text-[10px] uppercase tracking-[0.2em] text-cream bg-orange/85 px-3 py-1">
          {levelLabel}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className={\`font-display text-2xl text-ink leading-snug \${isHi ? 'font-hindi' : ''}\`}>
          <Link to={course.detailPath} className="hover:text-orange transition-colors">
            {title}
          </Link>
        </h3>
        <p className={\`mt-3 text-sm leading-relaxed text-stone flex-1 \${isHi ? 'font-hindi' : ''}\`}>{short}</p>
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
          <LinkButton to={wa} external variant="ghost" size="sm" className="w-full border border-sage/40">
            <MessageCircle className="size-3.5 text-orange" />
            {t.gurukul.enquire}
          </LinkButton>
        </div>
      </div>
    </article>
  )
}
`,
)

console.log('ui files written')
