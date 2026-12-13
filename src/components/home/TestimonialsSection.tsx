import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { useLanguage } from '@/context/LanguageContext'

export function TestimonialsSection() {
  const { t, isHi } = useLanguage()

  return (
    <Section tone="light">
      <Reveal>
        <SectionHeader title={t.testimonials.heading} subtitle={t.testimonials.subtitle} />
      </Reveal>
      <div className="grid md:grid-cols-3 gap-5">
        {[1, 2, 3].map((n, i) => (
          <Reveal key={n} delay={i * 0.06}>
            <blockquote className="border border-dashed border-sand bg-sand/20 p-6 md:p-7 h-full">
              <p className={`text-sm text-cosmic/65 italic ${isHi ? 'font-hindi not-italic' : ''}`}>
                {t.testimonials.placeholder}
              </p>
              <footer className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                Sample {n}
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
