import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { faqs } from '@/data/faqs'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

export function FaqSection() {
  const { t, lang, isHi } = useLanguage()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Section id="faq" tone="sand">
      <Reveal>
        <SectionHeader title={t.faq.heading} />
      </Reveal>
      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, i) => {
          const isOpen = open === i
          return (
            <Reveal key={faq.qEn} delay={i * 0.03}>
              <div className="border border-sand bg-ivory">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className={`font-display text-lg md:text-xl text-midnight ${isHi ? 'font-hindi' : ''}`}>
                    {lang === 'hi' ? faq.qHi : faq.qEn}
                  </span>
                  <ChevronDown
                    className={cn('size-5 shrink-0 text-gold transition-transform', isOpen && 'rotate-180')}
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className={`px-5 pb-5 text-sm leading-relaxed text-cosmic/70 ${isHi ? 'font-hindi' : ''}`}>
                      {lang === 'hi' ? faq.aHi : faq.aEn}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
