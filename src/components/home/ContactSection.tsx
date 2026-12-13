import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppEnquiry } from '@/components/contact/WhatsAppEnquiry'
import { useLanguage } from '@/context/LanguageContext'

export function ContactSection() {
  const { t } = useLanguage()

  return (
    <Section id="contact" tone="light">
      <Reveal>
        <SectionHeader title={t.contact.heading} subtitle={t.contact.subtitle} />
      </Reveal>
      <Reveal>
        <WhatsAppEnquiry />
      </Reveal>
    </Section>
  )
}
