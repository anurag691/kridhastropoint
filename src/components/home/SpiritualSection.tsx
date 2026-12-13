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
      <Section id="spiritual" tone="dark" className="!py-16 sm:!py-24 md:!py-32">
        <Reveal>
          <SectionHeader title={t.spiritual.heading} subtitle={t.spiritual.subtitle} light align="center" />
        </Reveal>

        <Reveal className="mt-10 sm:mt-12">
          <article className="overflow-hidden rounded-3xl border border-peach/15 bg-ink/50 shadow-[var(--shadow-soft)]">
            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <div className="relative min-h-[12rem] sm:min-h-[16rem] lg:min-h-full">
                <Media src={images.chakras} className="absolute inset-0" imgClassName="object-center" veil="side" />
                <div className="relative z-[2] flex h-full flex-col justify-end p-6 sm:p-8 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent lg:bg-none">
                  <p className="label-mono text-orange-soft mb-2">Seven Chakras Course</p>
                  <h3 className={`font-display text-2xl sm:text-3xl text-cream leading-tight max-w-md ${isHi ? 'font-hindi' : ''}`}>
                    {t.spiritual.chakrasTitle}
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-6 md:p-8 bg-gradient-to-b from-cosmic/80 to-ink/90 lg:bg-cosmic/40">
                <p className={`text-sm text-peach/90 mb-6 leading-relaxed ${isHi ? 'font-hindi' : ''}`}>
                  {t.spiritual.chakrasBody}
                </p>
                <ChakraExplorer />
                <p className={`mt-5 text-[11px] leading-relaxed text-peach/55 ${isHi ? 'font-hindi' : ''}`}>
                  {t.spiritual.chakrasNote}
                </p>
                <LinkButton to="/spiritual-practices/chakras" variant="primary" className="mt-6 w-full sm:w-auto">
                  {t.spiritual.chakrasCta}
                </LinkButton>
              </div>
            </div>
          </article>
        </Reveal>
      </Section>

      <Section tone="light" className="!py-16 sm:!py-24 md:!py-28">
        <div className="grid lg:grid-cols-2 gap-6">
          {cards.map((item, i) => (
            <Reveal key={item.to} delay={i * 0.08}>
              <article className="group relative min-h-[22rem] sm:min-h-[26rem] overflow-hidden rounded-2xl">
                <Media src={item.image} className="absolute inset-0" imgClassName="group-hover:scale-105" veil="bottom" />
                <div className="absolute inset-x-0 bottom-0 z-[2] p-6 sm:p-8 md:p-9">
                  <h3 className={`font-display text-2xl sm:text-3xl text-cream ${isHi ? 'font-hindi' : ''}`}>{item.title}</h3>
                  <p className={`mt-3 text-sm text-peach/85 max-w-md line-clamp-4 ${isHi ? 'font-hindi' : ''}`}>{item.body}</p>
                  <Link to={item.to} className="mt-5 inline-flex text-sm tracking-[0.14em] uppercase text-orange border-b border-orange/50 pb-1">
                    {item.cta}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 sm:mt-8 relative min-h-[18rem] sm:min-h-[22rem] overflow-hidden rounded-3xl">
          <Media src={images.gayatri} className="absolute inset-0" veil="side" />
          <div className="absolute inset-0 bg-ink/45" />
          <div className="relative z-[2] flex min-h-[18rem] sm:min-h-[22rem] items-end p-6 sm:p-8 md:p-12">
            <div className="max-w-2xl">
              <p className="font-hindi text-fern text-base sm:text-lg mb-2">{t.spiritual.gayatriHi}</p>
              <h3 className={`font-display text-2xl sm:text-3xl md:text-4xl text-cream ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.gayatriTitle}</h3>
              <p className={`mt-3 text-sm sm:text-base text-peach/90 ${isHi ? 'font-hindi' : ''}`}>
                {isHi ? 'गायत्री मंत्र की जप, संध्या और चिंतन पर आधारित निर्देशित आध्यात्मिक कार्यक्रम।' : 'A guided practice centred on the Gayatri Mantra, Sandhya timings, japa and contemplative reflection.'}
              </p>
              <LinkButton to="/spiritual-practices/gayatri-sadhana" variant="primary" className="mt-6 w-full sm:w-auto">
                {t.spiritual.gayatriCta}
              </LinkButton>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-6 sm:mt-8 relative min-h-[16rem] sm:min-h-[20rem] overflow-hidden rounded-3xl">
          <Media src={images.hanuman} className="absolute inset-0" veil="side" />
          <div className="absolute inset-0 bg-ink/45" />
          <div className="relative z-[2] flex min-h-[16rem] sm:min-h-[20rem] items-end p-6 sm:p-8 md:p-12">
            <div className="max-w-2xl">
              <p className="font-hindi text-fern text-base sm:text-lg mb-2">{t.spiritual.hanumanHi}</p>
              <h3 className={`font-display text-2xl sm:text-3xl md:text-4xl text-cream ${isHi ? 'font-hindi' : ''}`}>
                {t.spiritual.hanumanTitle}
              </h3>
              <p className={`mt-3 text-sm sm:text-base text-peach/90 ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.hanumanBody}</p>
              <LinkButton to="/spiritual-practices/hanuman-sadhana" variant="primary" className="mt-6 w-full sm:w-auto">
                {t.spiritual.hanumanCta}
              </LinkButton>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-6 sm:mt-8 relative min-h-[14rem] overflow-hidden rounded-2xl border border-orange/15">
          <Media src={images.sadhanaPaath} className="absolute inset-0" veil="side" />
          <div className="absolute inset-0 bg-ink/50" />
          <div className="relative z-[2] p-6 sm:p-8 md:p-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className={`font-display text-xl sm:text-2xl md:text-3xl text-cream ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.sadhanaTitle}</h3>
              <p className={`mt-2 max-w-xl text-sm text-peach/85 ${isHi ? 'font-hindi' : ''}`}>{t.spiritual.sadhanaBody}</p>
            </div>
            <LinkButton to="/spiritual-practices/sadhana-paath" variant="outline-light" className="w-full md:w-auto shrink-0">
              {t.spiritual.sadhanaCta}
            </LinkButton>
          </div>
        </Reveal>
      </Section>
    </>
  )
}