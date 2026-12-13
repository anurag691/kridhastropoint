import { Link } from 'react-router-dom'
import { useLanguage } from '@/context/LanguageContext'
import { CONTACT, DISCLAIMER } from '@/lib/utils'
import { images } from '@/data/images'

export function Footer() {
  const { t, lang, isHi } = useLanguage()

  return (
    <footer className="bg-gradient-to-br from-grove via-[#4f7358] to-[#5d8264] text-peach/85 grain relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-44 opacity-35 pointer-events-none">
        <img src={images.orangeSky} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-grove" />
      </div>
      <div className="container-premium section-pad relative z-10 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl sm:text-2xl tracking-[0.06em] sm:tracking-[0.1em] leading-tight text-cream break-words">
              KRIDHA ASTRO POINT
            </p>
            <p className={`mt-4 text-sm leading-relaxed text-peach/75 ${isHi ? 'font-hindi' : ''}`}>
              {CONTACT.philosophy[lang]}
            </p>
            <p className={`mt-6 font-display text-xl text-orange ${isHi ? 'font-hindi' : ''}`}>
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
                ['/vedic-sciences/face-reading', lang === 'hi' ? 'मुख लक्षण' : 'Face Reading'],
                ['/spiritual-practices/chakras', lang === 'hi' ? 'सात चक्र' : 'Seven Chakras'],
                ['/spiritual-practices/reiki', lang === 'hi' ? 'रेकी' : 'Reiki'],
                ['/spiritual-practices/mantra-sadhana', lang === 'hi' ? 'मंत्र साधना' : 'Mantra Sadhana'],
                ['/spiritual-practices/gayatri-sadhana', lang === 'hi' ? 'गायत्री साधना' : 'Gayatri Sadhana'],
                ['/spiritual-practices/hanuman-sadhana', lang === 'hi' ? 'हनुमान साधना' : 'Hanuman Sadhana'],
                ['/spiritual-practices/sadhana-paath', lang === 'hi' ? 'साधना व पाठ' : 'Sadhana & Paath'],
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
                <a href={`tel:${CONTACT.phoneTel}`} className="hover:text-cream transition-colors">
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-cream transition-colors">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <img
              src={images.founder}
              alt="Pt. Dev Tiwari"
              className="mt-6 h-28 w-28 rounded-2xl object-cover object-top border border-orange/30"
            />
          </div>
        </div>

        <div className="mt-14 border-t border-peach/15 pt-8 space-y-4">
          <p className={`text-xs leading-relaxed text-peach/45 max-w-4xl ${isHi ? 'font-hindi' : ''}`}>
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
