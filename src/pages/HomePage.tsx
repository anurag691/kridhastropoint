import { Seo } from '@/components/ui/Seo'
import { Hero } from '@/components/home/Hero'
import { AboutSection } from '@/components/home/AboutSection'
import { VedicSection } from '@/components/home/VedicSection'
import { SpiritualSection } from '@/components/home/SpiritualSection'
import { GurukulSection } from '@/components/home/GurukulSection'
import { WhySection } from '@/components/home/WhySection'
import { FounderSection } from '@/components/home/FounderSection'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { InteractiveSection } from '@/components/home/InteractiveSection'
import { GallerySection } from '@/components/home/GallerySection'
import { FaqSection } from '@/components/home/FaqSection'
import { ContactSection } from '@/components/home/ContactSection'

export function HomePage() {
  return (
    <>
      <Seo
        title="Kridha Astro Point | Vedic Sciences, Spiritual Practices & Learning Academy"
        description="Premium Vedic astrology, numerology, Vastu, palmistry and face reading consultations with Pt. Dev Tiwari in Greater Faridabad — Seven Chakras, Reiki, Mantra, Gayatri and Hanuman Sadhana."
        path="/"
      />
      <Hero />
      <AboutSection />
      <VedicSection />
      <SpiritualSection />
      <GurukulSection />
      <WhySection />
      <FounderSection />
      <TestimonialsSection />
      <InteractiveSection />
      <GallerySection />
      <FaqSection />
      <ContactSection />
    </>
  )
}
