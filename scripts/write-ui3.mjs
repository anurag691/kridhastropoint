import fs from 'fs'

fs.writeFileSync(
  'src/components/home/GallerySection.tsx',
  `import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { useLanguage } from '@/context/LanguageContext'
import { galleryImages } from '@/data/images'
import { cn } from '@/lib/utils'

export function GallerySection() {
  const { t, lang, isHi } = useLanguage()
  const [cat, setCat] = useState(0)
  const [active, setActive] = useState<(typeof galleryImages)[number] | null>(null)

  const filtered = useMemo(
    () => (cat === 0 ? galleryImages : galleryImages.filter((item) => item.cat === cat)),
    [cat],
  )

  return (
    <Section tone="sand" className="!py-24 md:!py-32">
      <Reveal>
        <SectionHeader title={t.gallery.heading} subtitle={t.gallery.subtitle} />
      </Reveal>

      <div className="flex flex-wrap gap-2 mb-8">
        {t.gallery.categories.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setCat(i)}
            className={cn(
              'rounded-full px-3.5 py-2 text-xs border transition-colors',
              cat === i ? 'bg-orange text-cream border-orange' : 'border-sage/40 bg-paper text-ink-soft hover:border-orange/40',
              isHi && 'font-hindi',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {filtered.map((item, i) => (
          <Reveal key={\`\${item.src}-\${i}\`} delay={i * 0.02}>
            <button
              type="button"
              onClick={() => setActive(item)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl text-left"
            >
              <Media src={item.src} className="absolute inset-0" imgClassName="group-hover:scale-105" />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors duration-500" />
              <span className={\`absolute bottom-3 left-3 right-3 z-[2] text-sm text-cream opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all \${isHi ? 'font-hindi' : ''}\`}>
                {lang === 'hi' ? item.hi : item.en}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[60] bg-ink/92 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <button type="button" className="absolute top-5 right-5 text-cream hover:text-orange" aria-label="Close" onClick={() => setActive(null)}>
            <X className="size-7" />
          </button>
          <img
            src={active.src}
            alt={lang === 'hi' ? active.hi : active.en}
            className="max-h-[85vh] max-w-full object-contain rounded-xl shadow-[var(--shadow-soft)]"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </Section>
  )
}
`,
)

fs.writeFileSync(
  'src/components/layout/Footer.tsx',
  `import { Link } from 'react-router-dom'
import { useLanguage } from '@/context/LanguageContext'
import { CONTACT, DISCLAIMER } from '@/lib/utils'
import { images } from '@/data/images'

export function Footer() {
  const { t, lang, isHi } = useLanguage()

  return (
    <footer className="bg-ink text-peach/80 grain relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-44 opacity-35 pointer-events-none">
        <img src={images.orangeSky} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink" />
      </div>
      <div className="container-premium section-pad relative z-10 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl tracking-[0.1em] text-cream">KRIDHA ASTRO POINT</p>
            <p className={\`mt-4 text-sm leading-relaxed text-peach/75 \${isHi ? 'font-hindi' : ''}\`}>
              {CONTACT.philosophy[lang]}
            </p>
            <p className={\`mt-6 font-display text-xl text-orange \${isHi ? 'font-hindi' : ''}\`}>
              {CONTACT.closing[lang]}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-orange mb-5">{t.footer.quick}</p>
            <ul className="space-y-3 text-sm">
              {[
                ['/', t.nav.home],
                ['/about', t.nav.about],
                ['/vedic-sciences', t.nav.vedic],
                ['/spiritual-practices', t.nav.spiritual],
                ['/courses', t.nav.courses],
                ['/contact', t.nav.contact],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-cream transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-fern mb-5">{t.footer.programs}</p>
            <ul className="space-y-3 text-sm">
              {[
                ['/vedic-sciences/astrology', lang === 'hi' ? 'ज्योतिष' : 'Astrology'],
                ['/vedic-sciences/numerology', lang === 'hi' ? 'अंक ज्योतिष' : 'Numerology'],
                ['/vedic-sciences/vastu', lang === 'hi' ? 'वास्तु' : 'Vastu'],
                ['/vedic-sciences/palmistry', lang === 'hi' ? 'हस्तरेखा' : 'Palmistry'],
                ['/spiritual-practices/chakras', lang === 'hi' ? 'सात चक्र' : 'Seven Chakras'],
                ['/spiritual-practices/reiki', lang === 'hi' ? 'रेकी' : 'Reiki'],
                ['/spiritual-practices/mantra-sadhana', lang === 'hi' ? 'मंत्र साधना' : 'Mantra Sadhana'],
                ['/spiritual-practices/gayatri-sadhana', lang === 'hi' ? 'गायत्री साधना' : 'Gayatri Sadhana'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-cream transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-orange mb-5">{t.footer.contact}</p>
            <ul className="space-y-3 text-sm">
              <li>{CONTACT.location}</li>
              <li>
                <a href={\`tel:\${CONTACT.phoneTel}\`} className="hover:text-cream transition-colors">
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={\`mailto:\${CONTACT.email}\`} className="hover:text-cream transition-colors">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <img
              src={images.founder}
              alt="Dr. Dev Tiwari"
              className="mt-6 h-28 w-28 rounded-2xl object-cover object-top border border-orange/30"
            />
          </div>
        </div>

        <div className="mt-14 border-t border-peach/15 pt-8 space-y-4">
          <p className={\`text-xs leading-relaxed text-peach/45 max-w-4xl \${isHi ? 'font-hindi' : ''}\`}>
            {DISCLAIMER[lang]}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-peach/45">
            <p>
              © {new Date().getFullYear()} {CONTACT.brand}. {t.footer.rights}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/privacy" className="hover:text-cream">{t.footer.privacy}</Link>
              <Link to="/terms" className="hover:text-cream">{t.footer.terms}</Link>
              <Link to="/disclaimer" className="hover:text-cream">{t.footer.disclaimer}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
`,
)

fs.writeFileSync(
  'public/favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="16" fill="#1c2a22"/>
  <circle cx="32" cy="32" r="18" stroke="#e56b2e" stroke-width="1.6"/>
  <circle cx="32" cy="32" r="9" stroke="#a8c4a0" stroke-width="1.2"/>
  <circle cx="32" cy="32" r="3" fill="#e56b2e"/>
</svg>
`,
)

const html = fs.readFileSync('index.html', 'utf8').replace(/#11152D/g, '#1c2a22')
fs.writeFileSync('index.html', html)

console.log('ui3 done')
