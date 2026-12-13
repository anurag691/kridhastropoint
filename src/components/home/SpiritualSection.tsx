import { Link } from 'react-router-dom'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { LinkButton } from '@/components/ui/Button'
import { ChakraExplorer } from '@/components/chakras/ChakraExplorer'
import { useLanguage } from '@/context/LanguageContext'
import { images } from '@/data/images'

export function SpiritualSection() {
  const { t, isHi } = useLanguage()
  const cards = [
    { title: t.spiritual.reikiTitle, body: t.spiritual.reikiBody, cta: t.spiritual.reikiCta, to: '/spiritual-practices/reiki', image: images.reiki },
    { title: t.spiritual.mantraTitle, body: t.spiritual.mantraBody, cta: t.spiritual.mantraCta, to: '/spiritual-practices/mantra-sadhana', image: images.mantra },
  ]

  return (
    <>
      <Section id="spiritual" tone="dark" className="!py-24 md:!py-32">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img src={images.chakras} alt="" className="h-full w-full object-cover" />
        </div>
        <Reveal>
          <SectionHeader title={t.spiritual.heading} subtitle={t.spiritual.subtitle} light />
        </Reveal>
        <Reveal>
          <div className="mb-10 max-w-3xl">
            <h3 className={`font-display text-3xl md:text-4xl text-cream ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.chakrasTitle}</h3>
            <p className={`mt-4 text-peach/80 ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.chakrasBody}</p>
          </div>
          <ChakraExplorer />
          <p className={`mt-6 text-xs text-peach/50 max-w-3xl ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.chakrasNote}</p>
          <div className="mt-8">
            <LinkButton to="/spiritual-practices/chakras" variant="primary">{t.spiritual.chakrasCta}</LinkButton>
          </div>
        </Reveal>
      </Section>

      <Section tone="light" className="!py-24 md:!py-28">
        <div className="grid lg:grid-cols-2 gap-6">
          {cards.map((item, i) => (
            <Reveal key={item.to} delay={i * 0.08}>
              <article className="group relative min-h-[26rem] overflow-hidden rounded-2xl">
                <Media src={item.image} className="absolute inset-0" imgClassName="group-hover:scale-105" veil="bottom" />
                <div className="absolute inset-x-0 bottom-0 z-[2] p-7 md:p-9">
                  <h3 className={`font-display text-3xl text-cream ${isHi ? 'font-hindi' : ''}`}>{item.title}</h3>
                  <p className={`mt-3 text-sm text-peach/85 max-w-md ${isHi ? 'font-hindi' : ''}`}>{item.body}</p>
                  <Link to={item.to} className="mt-6 inline-flex text-sm tracking-[0.14em] uppercase text-orange border-b border-orange/50 pb-1">{item.cta}</Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 relative min-h-[22rem] overflow-hidden rounded-3xl">
          <Media src={images.gayatri} className="absolute inset-0" veil="side" />
          <div className="absolute inset-0 bg-orange/20" />
          <div className="relative z-[2] flex min-h-[22rem] items-end p-8 md:p-12">
            <div className="max-w-2xl">
              <p className="font-hindi text-fern text-lg mb-3">{t.spiritual.gayatriHi}</p>
              <h3 className={`font-display text-3xl md:text-4xl text-cream ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.gayatriTitle}</h3>
              <p className={`mt-4 text-peach/90 ${isHi ? 'font-hindi' : ''}`}>{isHi ? 'गायत्री मंत्र की जप, संध्या और चिंतन पर आधारित एक माह का निर्देशित आध्यात्मिक कार्यक्रम।' : 'A disciplined one-month guided practice centred on the Gayatri Mantra, Sandhya timings, japa and contemplative reflection.'}</p>
              <LinkButton to="/spiritual-practices/gayatri-sadhana" variant="primary" className="mt-8">{t.spiritual.gayatriCta}</LinkButton>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-8 relative min-h-[20rem] overflow-hidden rounded-3xl">
          <Media src={images.hanuman} className="absolute inset-0" veil="side" />
          <div className="absolute inset-0 bg-orange-deep/25" />
          <div className="relative z-[2] flex min-h-[20rem] items-end p-8 md:p-12">
            <div className="max-w-2xl">
              <p className="font-hindi text-fern text-lg mb-3">{t.spiritual.hanumanHi}</p>
              <h3 className={`font-display text-3xl md:text-4xl text-cream ${isHi ? 'font-hindi' : ''}`}>
                {t.spiritual.hanumanTitle}
              </h3>
              <p className={`mt-4 text-peach/90 ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.hanumanBody}</p>
              <LinkButton to="/spiritual-practices/hanuman-sadhana" variant="primary" className="mt-8">
                {t.spiritual.hanumanCta}
              </LinkButton>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-8 relative min-h-[14rem] overflow-hidden rounded-2xl">
          <Media src={images.sadhanaPaath} className="absolute inset-0" veil="side" />
          <div className="relative z-[2] p-8 md:p-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h3 className={`font-display text-2xl md:text-3xl text-cream ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.sadhanaTitle}</h3>
              <p className={`mt-2 max-w-xl text-sm text-peach/85 ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.sadhanaBody}</p>
            </div>
            <LinkButton to="/spiritual-practices/sadhana-paath" variant="outline-light">{t.spiritual.sadhanaCta}</LinkButton>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
