import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { FounderSection } from '@/components/home/FounderSection'
import { WhySection } from '@/components/home/WhySection'
import { useLanguage } from '@/context/LanguageContext'

export function AboutPage() {
  const { t, isHi } = useLanguage()

  return (
    <>
      <Seo
        title="About Kridha Astro Point | Pt. Dev Tiwari"
        description="Learn about Kridha Astro Point in Greater Faridabad — Vedic knowledge, spiritual practice and holistic learning under Pt. Dev Tiwari."
        path="/about"
      />
      <PageHero
        eyebrow="About"
        title={t.about.heading}
        subtitle={t.about.intro}
        hindi="प्राचीन ज्ञान, आध्यात्मिक चेतना और जीवन में सकारात्मक परिवर्तन।"
      />
      <Section tone="light">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: t.about.pillar1Title, body: t.about.pillar1Body },
            { title: t.about.pillar2Title, body: t.about.pillar2Body },
            { title: t.about.pillar3Title, body: t.about.pillar3Body },
          ].map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="border border-sand p-6 h-full">
                <p className="font-mono text-[10px] tracking-[0.22em] text-gold mb-3">0{i + 1}</p>
                <h2 className={`font-display text-2xl ${isHi ? 'font-hindi' : ''}`}>{p.title}</h2>
                <p className={`mt-3 text-sm text-cosmic/70 ${isHi ? 'font-hindi' : ''}`}>{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 max-w-3xl">
          <h2 className={`font-display text-3xl md:text-4xl ${isHi ? 'font-hindi' : ''}`}>{t.about.founderHeading}</h2>
          <p className={`mt-5 leading-relaxed text-cosmic/75 ${isHi ? 'font-hindi' : ''}`}>{t.about.founderBody}</p>
        </Reveal>
      </Section>
      <FounderSection />
      <WhySection />
    </>
  )
}
