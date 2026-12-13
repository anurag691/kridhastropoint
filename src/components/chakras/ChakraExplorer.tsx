import { useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { chakras } from '@/data/chakras'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

export function ChakraExplorer() {
  const { lang, isHi } = useLanguage()
  const [activeId, setActiveId] = useState(chakras[3].id)
  const active = chakras.find((c) => c.id === activeId) ?? chakras[0]

  return (
    <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-14 items-start">
      <div className="relative mx-auto lg:mx-0 w-full max-w-[220px]">
        <div className="absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-gold/10 via-gold/40 to-gold/10" />
        <ul className="relative flex flex-col-reverse gap-3 py-2">
          {chakras.map((chakra) => {
            const selected = chakra.id === activeId
            return (
              <li key={chakra.id} className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setActiveId(chakra.id)}
                  aria-pressed={selected}
                  className={cn(
                    'relative size-12 rounded-full border-2 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                    selected ? 'scale-110 shadow-[0_0_24px_rgba(199,164,106,0.35)]' : 'opacity-80 hover:opacity-100',
                  )}
                  style={{
                    backgroundColor: `${chakra.color}${selected ? 'ee' : '99'}`,
                    borderColor: selected ? '#C7A46A' : 'rgba(248,245,239,0.35)',
                  }}
                  title={lang === 'hi' ? chakra.nameHi : chakra.nameEn}
                >
                  <span className="sr-only">{lang === 'hi' ? chakra.nameHi : chakra.nameEn}</span>
                  <span className="absolute -right-14 top-1/2 -translate-y-1/2 hidden lg:block font-mono text-[10px] tracking-wider text-champagne/70">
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
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
          className="rounded-sm border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-sm"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className="inline-block size-3 rounded-full"
              style={{ backgroundColor: active.color }}
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
              {lang === 'hi' ? 'चक्र' : 'Chakra'} 0{active.number}
            </p>
          </div>
          <h3 className={`font-display text-3xl md:text-4xl text-ivory ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi' ? active.nameHi : active.nameEn}
          </h3>
          <p className="mt-2 font-hindi text-xl text-champagne/80">{active.sanskrit}</p>

          <div className="mt-8 grid sm:grid-cols-2 gap-5 text-sm">
            <Meta label={lang === 'hi' ? 'विषय' : 'Theme'} value={lang === 'hi' ? active.themeHi : active.themeEn} />
            <Meta label={lang === 'hi' ? 'तत्व' : 'Element'} value={lang === 'hi' ? active.elementHi : active.elementEn} />
            <Meta label={lang === 'hi' ? 'बीज मंत्र' : 'Seed mantra'} value={active.mantra} />
            <Meta
              label={lang === 'hi' ? 'पारंपरिक रंग' : 'Traditional colour'}
              value={
                <span className="inline-flex items-center gap-2">
                  <span className="size-3 rounded-full border border-white/20" style={{ backgroundColor: active.color }} />
                  {active.color}
                </span>
              }
            />
          </div>

          <p className={`mt-6 text-champagne/85 leading-relaxed ${isHi ? 'font-hindi text-base' : ''}`}>
            {lang === 'hi' ? active.descriptionHi : active.descriptionEn}
          </p>
          <p className={`mt-4 text-sm text-gold/90 ${isHi ? 'font-hindi' : ''}`}>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold/70 mr-2">
              {lang === 'hi' ? 'अभ्यास' : 'Practice'}
            </span>
            {lang === 'hi' ? active.practiceHi : active.practiceEn}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function Meta({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="border-t border-white/10 pt-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-champagne/50 mb-1">{label}</p>
      <div className="text-ivory/90">{value}</div>
    </div>
  )
}
