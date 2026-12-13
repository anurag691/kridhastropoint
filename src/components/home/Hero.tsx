import { motion } from 'framer-motion'
import { ArrowDown, MessageCircle } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { LinkButton } from '@/components/ui/Button'
import { images } from '@/data/images'
import { whatsappUrl } from '@/lib/utils'

export function Hero() {
  const { t, lang, isHi } = useLanguage()
  const wa = whatsappUrl(
    lang === 'hi'
      ? 'नमस्ते, मैं कृधा एस्ट्रो पॉइंट से जुड़ना चाहता/चाहती हूँ।'
      : 'Namaste, I would like to connect with Kridha Astro Point.',
  )

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink">
      <motion.img
        src={images.hero}
        alt=""
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: 'easeOut' }}
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/75 to-orange/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="pointer-events-none absolute -left-20 top-24 size-72 rounded-full bg-orange/30 blur-3xl" />
      <div className="pointer-events-none absolute right-10 bottom-24 size-80 rounded-full bg-sage/25 blur-3xl" />

      <div className="relative z-10 container-premium section-pad grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-10 items-end min-h-[100svh] pt-24 sm:pt-28 md:pt-32 pb-24 sm:pb-20">
        <div className="pb-4 sm:pb-8 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 sm:mb-7 lg:hidden overflow-hidden rounded-2xl border border-peach/30 aspect-[5/4] w-full max-w-sm shadow-[var(--shadow-soft)]"
          >
            <img src={images.founder} alt="Pt. Dev Tiwari" className="h-full w-full object-cover object-top" />
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="label-mono mb-3 sm:mb-4 text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.28em]">
            {t.hero.eyebrow}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display text-peach text-base sm:text-xl md:text-2xl tracking-[0.08em] sm:tracking-[0.14em] mb-2 sm:mb-3"
          >
            KRIDHA ASTRO POINT
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.85 }}
            className={`font-display text-[2rem] sm:text-5xl md:text-6xl lg:text-[4.2rem] leading-[1.1] text-cream text-balance break-words ${isHi ? 'font-hindi' : ''}`}
          >
            {t.hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`mt-5 max-w-xl text-lg text-peach/90 ${isHi ? 'font-hindi' : ''}`}
          >
            {t.hero.supporting}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.28 }}
            className="mt-3 font-hindi text-lg text-fern"
          >
            {t.hero.hindi}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className={`mt-6 max-w-xl text-sm md:text-base leading-relaxed text-cream/70 ${isHi ? 'font-hindi' : ''}`}
          >
            {t.hero.body}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-8 sm:mt-9 flex flex-col sm:flex-row gap-3 w-full"
          >
            <LinkButton to="/courses" variant="primary" size="lg" className="w-full sm:w-auto">
              {t.hero.ctaPrimary}
            </LinkButton>
            <LinkButton to={wa} external variant="green" size="lg" className="w-full sm:w-auto">
              <MessageCircle className="size-4" />
              {t.hero.ctaSecondary}
            </LinkButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9 }}
          className="relative hidden lg:block"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-orange/40 via-sage/30 to-transparent blur-xl" />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-peach/30 shadow-[var(--shadow-soft)] aspect-[4/5] max-h-[70vh]">
            <img
              src={images.founder}
              alt="Pt. Dev Tiwari — Kridha Astro Point"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-6">
              <p className="label-mono text-orange-soft mb-1">Founder</p>
              <p className="font-display text-2xl text-cream">Pt. Dev Tiwari</p>
              <p className="text-sm text-peach/80 mt-1">Sector 75, Greater Faridabad</p>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-peach/70 hover:text-orange transition-colors"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.28em]">{t.hero.scroll}</span>
        <ArrowDown className="size-4 animate-bounce" />
      </a>
    </section>
  )
}
