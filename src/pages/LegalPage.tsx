import { Seo } from '@/components/ui/Seo'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { DISCLAIMER } from '@/lib/utils'
import { useLanguage } from '@/context/LanguageContext'

type Kind = 'privacy' | 'terms' | 'disclaimer'

export function LegalPage({ kind }: { kind: Kind }) {
  const { lang, isHi } = useLanguage()

  const meta = {
    privacy: {
      title: lang === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy',
      path: '/privacy',
      body:
        lang === 'hi'
          ? 'यह वेबसाइट संपर्क पूछताछ और भाषा वरीयता जैसी आवश्यक जानकारी संग्रहीत कर सकती है। हम आपकी व्यक्तिगत जानकारी को बिना अनुमति तीसरे पक्ष को नहीं बेचते। व्हाट्सऐप या ईमेल से भेजी गई जानकारी संबंधित प्लेटफ़ॉर्म की नीतियों के अधीन होती है। विस्तृत कानूनी पाठ ग्राहक पुष्टि पर अद्यतन किया जाएगा।'
          : 'This website may store essential preferences such as language selection and may process contact enquiries you initiate. We do not sell personal information to third parties. Information you send via WhatsApp or email is subject to those platforms’ policies. A fuller legal text will be updated upon client confirmation.',
    },
    terms: {
      title: lang === 'hi' ? 'नियम और शर्तें' : 'Terms and Conditions',
      path: '/terms',
      body:
        lang === 'hi'
          ? 'इस वेबसाइट की सामग्री शैक्षिक और सूचनात्मक उद्देश्य से प्रस्तुत है। परामर्श और पाठ्यक्रम उपलब्धता पूछताछ पर पुष्टि की जाती है। वेबसाइट सामग्री बिना सूचना बदली जा सकती है। शुल्क, बैच तिथियाँ और विशिष्ट अनुष्ठान निर्देश यहाँ आविष्कृत नहीं हैं।'
          : 'Content on this website is presented for educational and informational purposes. Consultation and course availability are confirmed upon enquiry. Website content may change without notice. Fees, batch dates and specific ritual instructions are not invented on this site.',
    },
    disclaimer: {
      title: lang === 'hi' ? 'अस्वीकरण' : 'Disclaimer',
      path: '/disclaimer',
      body: DISCLAIMER[lang],
    },
  }[kind]

  return (
    <>
      <Seo title={`${meta.title} | Kridha Astro Point`} description={meta.body.slice(0, 155)} path={meta.path} />
      <PageHero title={meta.title} dark={false} />
      <Section tone="light">
        <p className={`max-w-3xl leading-relaxed text-cosmic/80 ${isHi ? 'font-hindi' : ''}`}>{meta.body}</p>
      </Section>
    </>
  )
}
