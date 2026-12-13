import { Seo } from '@/components/ui/Seo'
import { LinkButton } from '@/components/ui/Button'
import { useLanguage } from '@/context/LanguageContext'

export function NotFoundPage() {
  const { lang, isHi } = useLanguage()

  return (
    <>
      <Seo title="Page not found" description="The requested page could not be found." path="/404" />
      <section className="min-h-[70vh] flex items-center justify-center section-pad bg-midnight text-ivory grain relative">
        <div className="relative z-10 text-center max-w-lg">
          <p className="font-mono text-gold tracking-[0.3em] text-sm mb-4">404</p>
          <h1 className={`font-display text-4xl md:text-5xl ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi' ? 'पृष्ठ नहीं मिला' : 'Page not found'}
          </h1>
          <p className={`mt-4 text-champagne/70 ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi'
              ? 'आप जिस पृष्ठ की खोज कर रहे हैं वह उपलब्ध नहीं है।'
              : 'The page you are looking for is not available.'}
          </p>
          <LinkButton to="/" variant="primary" className="mt-8">
            {lang === 'hi' ? 'होम पर जाएँ' : 'Return home'}
          </LinkButton>
        </div>
      </section>
    </>
  )
}
