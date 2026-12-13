import { useEffect, useMemo, useState } from 'react'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

const wisdomPool = {
  en: [
    'Begin with curiosity. Continue with discipline. Rest in awareness.',
    'A single sincere mantra repetition is worth more than hurried abundance.',
    'Ancient wisdom becomes living wisdom when practised with compassion.',
    'Clarity grows in quiet attention — one breath, one mantra, one day.',
  ],
  hi: [
    'जिज्ञासा से आरंभ करें। अनुशासन से आगे बढ़ें। जागरूकता में विश्राम करें।',
    'एक सच्चा मंत्र जप, जल्दबाजी में किए गए अनेक जपों से अधिक मूल्यवान है।',
    'प्राचीन ज्ञान तब जीवंत होता है जब उसे करुणा के साथ अभ्यास किया जाए।',
    'स्पष्टता शांत ध्यान में बढ़ती है — एक श्वास, एक मंत्र, एक दिन।',
  ],
}

type TrackerKey = 'meditation' | 'japa' | 'paath' | 'reflection'

export function InteractiveSection() {
  const { t, lang, isHi } = useLanguage()
  const dayIndex = useMemo(() => {
    const start = new Date(new Date().getFullYear(), 0, 0)
    const diff = Date.now() - start.getTime()
    return Math.floor(diff / 86400000) % wisdomPool.en.length
  }, [])

  const storageKey = `kap-tracker-${new Date().toISOString().slice(0, 10)}`
  const [done, setDone] = useState<Record<TrackerKey, boolean>>({
    meditation: false,
    japa: false,
    paath: false,
    reflection: false,
  })

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw) setDone(JSON.parse(raw) as Record<TrackerKey, boolean>)
    } catch {
      /* ignore */
    }
  }, [storageKey])

  const toggle = (key: TrackerKey) => {
    setDone((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      localStorage.setItem(storageKey, JSON.stringify(next))
      return next
    })
  }

  const reset = () => {
    const empty = { meditation: false, japa: false, paath: false, reflection: false }
    setDone(empty)
    localStorage.setItem(storageKey, JSON.stringify(empty))
  }

  const items: { key: TrackerKey; label: string }[] = [
    { key: 'meditation', label: t.interactive.meditation },
    { key: 'japa', label: t.interactive.japa },
    { key: 'paath', label: t.interactive.paath },
    { key: 'reflection', label: t.interactive.reflection },
  ]

  return (
    <Section tone="light">
      <Reveal>
        <SectionHeader title={t.interactive.heading} />
      </Reveal>
      <div className="grid lg:grid-cols-2 gap-8">
        <Reveal>
          <div className="border border-sand bg-sand/30 p-7 md:p-9 h-full">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold mb-4">
              {t.interactive.dailyWisdom}
            </p>
            <p className={`font-display text-2xl md:text-3xl text-midnight leading-snug ${isHi ? 'font-hindi' : 'italic'}`}>
              {wisdomPool[lang][dayIndex]}
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="border border-sand p-7 md:p-9 h-full">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold mb-5">
              {t.interactive.tracker}
            </p>
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => toggle(item.key)}
                    className={cn(
                      'w-full flex items-center justify-between border px-4 py-3 text-left text-sm transition-colors',
                      done[item.key]
                        ? 'border-sage/50 bg-sage/10 text-midnight'
                        : 'border-sand hover:border-gold/40 text-cosmic/80',
                      isHi && 'font-hindi',
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-gold">
                      {done[item.key] ? (lang === 'hi' ? 'पूर्ण' : 'Done') : (lang === 'hi' ? 'चिह्नित करें' : 'Mark')}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={reset}
              className={`mt-4 text-xs text-cosmic/50 hover:text-plum ${isHi ? 'font-hindi' : 'tracking-wide uppercase'}`}
            >
              {t.interactive.reset}
            </button>
            <p className={`mt-6 text-xs text-cosmic/50 ${isHi ? 'font-hindi' : ''}`}>{t.interactive.dashboardNote}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
