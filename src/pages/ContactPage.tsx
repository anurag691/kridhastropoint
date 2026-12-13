import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppEnquiry } from '@/components/contact/WhatsAppEnquiry'
import { FaqSection } from '@/components/home/FaqSection'
import { useLanguage } from '@/context/LanguageContext'

export function ContactPage() {
  const { t } = useLanguage()

  return (
    <>
      <Seo
        title="Contact Kridha Astro Point | Book Consultation Faridabad"
        description="Contact Pt. Dev Tiwari at Kridha Astro Point, Sector 75, Greater Faridabad. WhatsApp +91 97165 48326 · kridhastropoint@gmail.com"
        path="/contact"
      />
      <PageHero eyebrow={t.nav.contact} title={t.contact.heading} subtitle={t.contact.subtitle} />
      <Section tone="light">
        <Reveal>
          <WhatsAppEnquiry />
        </Reveal>
      </Section>
      <FaqSection />
    </>
  )
}
