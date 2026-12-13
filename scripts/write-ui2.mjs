import fs from 'fs'

fs.writeFileSync(
  'src/components/ui/PageHero.tsx',
  `import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'
import { images } from '@/data/images'

export function PageHero({
  eyebrow,
  title,
  subtitle,
  hindi,
  image,
  children,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  hindi?: string
  image?: string
  children?: ReactNode
  dark?: boolean
}) {
  const bg = image ?? images.orangeSky

  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 grain min-h-[52vh] flex items-end bg-ink text-cream">
      <Media src={bg} className="absolute inset-0" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/75 to-orange/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="container-premium section-pad relative z-10 max-w-4xl pb-2">
        <Reveal>
          {eyebrow ? <p className="label-mono mb-4">{eyebrow}</p> : null}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.08] text-balance text-cream">
            {title}
          </h1>
          {hindi ? <p className="mt-4 font-hindi text-xl md:text-2xl text-fern">{hindi}</p> : null}
          {subtitle ? (
            <p className="mt-5 text-base md:text-lg text-peach/85 max-w-2xl leading-relaxed">{subtitle}</p>
          ) : null}
          {children}
        </Reveal>
      </div>
    </section>
  )
}
`,
)

fs.writeFileSync(
  'src/components/home/WhySection.tsx',
  `import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { useLanguage } from '@/context/LanguageContext'
import { images } from '@/data/images'

const whyImages = [
  images.cosmos,
  images.founder,
  images.books,
  images.yogaStudio,
  images.forestLight,
  images.templeLight,
]

export function WhySection() {
  const { t, isHi } = useLanguage()

  return (
    <Section tone="mist" className="!py-24 md:!py-32">
      <Reveal>
        <SectionHeader title={t.why.heading} align="center" />
      </Reveal>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {t.why.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <article className="group relative min-h-[16rem] overflow-hidden rounded-2xl">
              <Media src={whyImages[i]} className="absolute inset-0" imgClassName="group-hover:scale-105" veil="bottom" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-orange/10" />
              <div className="absolute inset-x-0 bottom-0 z-[2] p-6">
                <p className="label-mono mb-2 text-orange-soft">0{i + 1}</p>
                <h3 className={\`font-display text-2xl text-cream \${isHi ? 'font-hindi' : ''}\`}>{item.title}</h3>
                <p className={\`mt-2 text-sm text-peach/85 \${isHi ? 'font-hindi' : ''}\`}>{item.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
`,
)

fs.writeFileSync(
  'src/components/home/GurukulSection.tsx',
  `import { Section } from '@/components/ui/Section'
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
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 to-orange/25" />
        <div className="relative z-[2] p-8 md:p-12 max-w-2xl">
          <p className="label-mono mb-3 text-orange-soft">Kridha Gurukul</p>
          <h2 className={\`font-display text-3xl md:text-5xl text-cream \${isHi ? 'font-hindi' : ''}\`}>
            {t.gurukul.heading}
          </h2>
          <p className={\`mt-4 text-peach/90 \${isHi ? 'font-hindi' : ''}\`}>{t.gurukul.subtitle}</p>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6">
        {courses.map((course, i) => (
          <Reveal key={course.id} delay={i * 0.04}>
            <CourseCard course={course} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 rounded-3xl border border-sage/40 bg-mist/60 p-8 md:p-10">
        <p className="label-mono mb-5">{t.gurukul.methodology}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.gurukul.features.map((feature) => (
            <p key={feature} className={\`border-l-4 border-orange/60 pl-4 text-sm text-ink-soft \${isHi ? 'font-hindi' : ''}\`}>
              {feature}
            </p>
          ))}
        </div>
        <p className={\`mt-6 text-xs text-stone \${isHi ? 'font-hindi' : ''}\`}>{t.gurukul.note}</p>
        <LinkButton to="/courses" variant="primary" className="mt-8">
          {t.nav.courses}
        </LinkButton>
      </Reveal>
    </Section>
  )
}
`,
)

// Patch Hero to show founder on mobile
let hero = fs.readFileSync('src/components/home/Hero.tsx', 'utf8')
if (!hero.includes('lg:hidden')) {
  hero = hero.replace(
    `<motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.9 }} className="relative hidden lg:block">`,
    `<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="relative lg:hidden mb-6">
          <div className="overflow-hidden rounded-2xl border border-peach/30 aspect-[5/4] max-w-md mx-auto shadow-[var(--shadow-soft)]">
            <img src={images.founder} alt="Dr. Dev Tiwari" className="h-full w-full object-cover object-top" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.9 }} className="relative hidden lg:block">`,
  )
  // Better approach: put mobile photo inside left column after eyebrow
  // Actually the grid places mobile photo awkwardly. Let's restructure differently.
}
fs.writeFileSync('src/components/home/Hero.tsx', hero)

console.log('ui2 written')
