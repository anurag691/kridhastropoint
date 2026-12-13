import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { MessageCircle, Menu, X } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { Button, LinkButton } from '@/components/ui/Button'
import { cn, whatsappUrl } from '@/lib/utils'

const links = [
  { to: '/', key: 'home' as const },
  { to: '/about', key: 'about' as const },
  { to: '/vedic-sciences', key: 'vedic' as const },
  { to: '/spiritual-practices', key: 'spiritual' as const },
  { to: '/courses', key: 'courses' as const },
  { to: '/courses#gurukul', key: 'gurukul' as const },
  { to: '/contact', key: 'contact' as const },
]

export function Navbar() {
  const { t, lang, toggleLang, isHi } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const wa = whatsappUrl(
    lang === 'hi'
      ? 'नमस्ते, मैं कृधा एस्ट्रो पॉइंट से परामर्श/पाठ्यक्रम के बारे में जानकारी चाहता/चाहती हूँ।'
      : 'Namaste, I would like to enquire about a consultation or course at Kridha Astro Point.',
  )

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 pt-[env(safe-area-inset-top)]',
          scrolled || open
            ? 'bg-ink/95 backdrop-blur-md border-b border-orange/20 shadow-[var(--shadow-soft)]'
            : 'bg-gradient-to-b from-ink/80 to-transparent',
        )}
      >
        <div className="container-premium section-pad flex h-14 sm:h-16 items-center justify-between gap-2">
          <Link to="/" className="group min-w-0 flex-1 overflow-hidden pr-2">
            <span className="block truncate font-display text-[0.85rem] sm:text-lg md:text-xl leading-tight tracking-[0.03em] text-cream group-hover:text-peach transition-colors">
              KRIDHA ASTRO POINT
            </span>
            <span className="mt-0.5 hidden md:block truncate font-mono text-[8px] lg:text-[9px] leading-none uppercase tracking-[0.14em] text-orange/90">
              Cosmic Wisdom · Conscious Living
            </span>
          </Link>

          <nav className="hidden min-[1400px]:flex shrink-0 items-center gap-3 lg:gap-4" aria-label="Primary">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'whitespace-nowrap text-[10px] uppercase tracking-[0.12em] transition-colors',
                    isActive ? 'text-orange' : 'text-peach/75 hover:text-cream',
                  )
                }
              >
                {t.nav[link.key]}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="rounded-full border border-peach/30 px-2 py-1 font-mono text-[10px] sm:text-[11px] tracking-wider text-peach hover:border-orange hover:text-orange transition-colors"
              aria-label={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
            >
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>

            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex size-9 items-center justify-center rounded-full border border-peach/40 text-peach hover:border-orange hover:text-orange transition-colors min-[1400px]:hidden"
              aria-label={t.nav.whatsapp}
            >
              <MessageCircle className="size-4" />
            </a>

            <LinkButton to={wa} external variant="outline-light" size="sm" className="hidden min-[1400px]:inline-flex">
              <MessageCircle className="size-3.5" />
              {t.nav.whatsapp}
            </LinkButton>

            <LinkButton to="/contact" variant="primary" size="sm" className="hidden min-[1400px]:inline-flex">
              {t.nav.book}
            </LinkButton>

            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-full border border-peach/40 bg-ink/40 text-cream min-[1400px]:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
              <span className="sr-only">{open ? t.nav.close : t.nav.menu}</span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={cn(
          'fixed inset-0 z-40 min-[1400px]:hidden transition-all duration-500',
          open ? 'pointer-events-auto' : 'pointer-events-none',
        )}
      >
        <button
          type="button"
          className={cn('absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity', open ? 'opacity-100' : 'opacity-0')}
          aria-label={t.nav.close}
          onClick={() => setOpen(false)}
        />
        <aside
          className={cn(
            'absolute right-0 top-0 h-full w-[min(100%,20rem)] bg-ink-soft border-l border-orange/25 p-6 pt-[calc(4.5rem+env(safe-area-inset-top))] shadow-[var(--shadow-soft)] transition-transform duration-500',
            open ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'font-display text-xl sm:text-2xl transition-colors',
                    isActive ? 'text-orange' : 'text-cream hover:text-peach',
                    isHi && 'font-hindi',
                  )
                }
              >
                {t.nav[link.key]}
              </NavLink>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <LinkButton to="/contact" variant="primary" size="md" className="w-full">
              {t.nav.book}
            </LinkButton>
            <LinkButton to={wa} external variant="green" size="md" className="w-full">
              <MessageCircle className="size-4" />
              {t.nav.whatsapp}
            </LinkButton>
            <Button variant="ghost" className="w-full text-peach" onClick={toggleLang}>
              {lang === 'en' ? 'हिंदी में देखें' : 'View in English'}
            </Button>
          </div>
        </aside>
      </div>
    </>
  )
}
