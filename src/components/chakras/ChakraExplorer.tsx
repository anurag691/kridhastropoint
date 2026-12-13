import { useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { chakras } from '@/data/chakras'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

export function ChakraExplorer({ className }: { className?: string }) {
  const { lang, isHi } = useLanguage()
  const [activeId, setActiveId] = useState(chakras[3].id)
  const active = chakras.find((c) => c.id === activeId) ?? chakras[0]

  return (
    <div className={cn('space-y-5', className)}>
      <div className="lg:hidden -mx-1">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange/80 mb-2 px-1">
          {lang === 'hi' ? 'चक्र चुनें' : 'Select a chakra'}
        </p>
        <div className="flex gap-2 overflow-x-auto pb-2 px-1 snap-x snap-mandatory [scrollbar-width:thin]">
          {chakras.map((chakra) => {
            const selected = chakra.id === activeId
            const short = lang === 'hi' ? chakra.sanskrit : chakra.mantra
            return (
              <button
                key={chakra.id}
                type="button"
                onClick={() => setActiveId(chakra.id)}
                aria-pressed={selected}
                className={cn(
                  'snap-start shrink-0 flex items-center gap-2 rounded-full border px-3 py-2 text-left transition-colors',
                  selected
                    ? 'border-orange bg-orange/20 text-cream'
                    : 'border-peach/25 bg-ink/40 text-peach/85',
                )}
              >
                <span
                  className="size-2.5 shrink-0 rounded-full border border-white/20"
                  style={{ backgroundColor: chakra.color }}
                />
                <span className="font-mono text-[10px] tracking-wider">0{chakra.number}</span>
                <span className={`text-xs ${isHi ? 'font-hindi' : ''}`}>{short}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,11rem)_1fr] gap-6 lg:gap-10 items-start">
        <div className="relative mx-auto hidden lg:block w-full max-w-[11rem]">
          <div className="absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-orange/10 via-orange/45 to-orange/10" />
          <ul className="relative flex flex-col-reverse gap-2.5 py-2">
            {chakras.map((chakra) => {
              const selected = chakra.id === activeId
              return (
                <li key={chakra.id} className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setActiveId(chakra.id)}
                    aria-pressed={selected}
                    className={cn(
                      'relative size-11 rounded-full border-2 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange',
                      selected ? 'scale-110 shadow-[0_0_20px_rgba(229,107,46,0.35)]' : 'opacity-85 hover:opacity-100',
                    )}
                    style={{
                      backgroundColor: `${chakra.color}${selected ? 'ee' : 'aa'}`,
                      borderColor: selected ? '#e56b2e' : 'rgba(248,217,192,0.35)',
                    }}
                    title={lang === 'hi' ? chakra.nameHi : chakra.nameEn}
                  >
                    <span className="sr-only">{lang === 'hi' ? chakra.nameHi : chakra.nameEn}</span>
                    <span className="absolute -right-12 top-1/2 -translate-y-1/2 font-mono text-[10px] tracking-wider text-peach/70">
                      0{chakra.number}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-peach/15 bg-cream text-ink shadow-[var(--shadow-soft)] p-5 sm:p-6 md:p-8"
          >
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-block size-3 rounded-full" style={{ backgroundColor: active.color }} />
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange">
                {lang === 'hi' ? 'चक्र' : 'Chakra'} 0{active.number}
              </p>
            </div>
            <h3 className={`font-display text-2xl sm:text-3xl leading-tight text-ink ${isHi ? 'font-hindi' : ''}`}>
              {lang === 'hi' ? active.nameHi : active.nameEn}
            </h3>
            <p className="mt-1 font-hindi text-lg text-grove">{active.sanskrit}</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <Meta label={lang === 'hi' ? 'विषय' : 'Theme'} value={lang === 'hi' ? active.themeHi : active.themeEn} />
              <Meta label={lang === 'hi' ? 'तत्व' : 'Element'} value={lang === 'hi' ? active.elementHi : active.elementEn} />
              <Meta label={lang === 'hi' ? 'बीज मंत्र' : 'Seed mantra'} value={active.mantra} />
              <Meta
                label={lang === 'hi' ? 'रंग' : 'Colour'}
                value={
                  <span className="inline-flex items-center gap-2">
                    <span className="size-3 rounded-full border border-ink/10" style={{ backgroundColor: active.color }} />
                    {active.color}
                  </span>
                }
              />
            </div>

            <p className={`mt-5 text-sm sm:text-base text-stone leading-relaxed ${isHi ? 'font-hindi' : ''}`}>
              {lang === 'hi' ? active.descriptionHi : active.descriptionEn}
            </p>
            <p className={`mt-4 text-sm text-grove border-t border-sand pt-4 ${isHi ? 'font-hindi' : ''}`}>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-orange mr-2">
                {lang === 'hi' ? 'अभ्यास' : 'Practice'}
              </span>
              {lang === 'hi' ? active.practiceHi : active.practiceEn}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function Meta({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-xl bg-mist/80 px-3 py-2.5">
      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-stone mb-1">{label}</p>
      <div className="text-ink text-sm leading-snug">{value}</div>
    </div>
  )
}