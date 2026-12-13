import { useMemo, useState } from 'react'
import { MessageCircle, Phone, Mail } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { Button, LinkButton } from '@/components/ui/Button'
import { CONTACT, whatsappUrl } from '@/lib/utils'

export function WhatsAppEnquiry() {
  const { t, lang, isHi } = useLanguage()
  const [categoryIndex, setCategoryIndex] = useState(0)
  const [name, setName] = useState('')
  const [note, setNote] = useState('')

  const category = t.contact.categories[categoryIndex]

  const message = useMemo(() => {
    if (lang === 'hi') {
      return [
        'नमस्ते कृधा एस्ट्रो पॉइंट,',
        name ? `मेरा नाम ${name} है।` : '',
        `मैं "${category}" के बारे में जानकारी चाहता/चाहती हूँ।`,
        note ? `विवरण: ${note}` : '',
        'कृपया उपलब्धता और अगले चरण बताएँ।',
      ]
        .filter(Boolean)
        .join('\n')
    }
    return [
      'Namaste Kridha Astro Point,',
      name ? `My name is ${name}.` : '',
      `I would like to enquire about: ${category}.`,
      note ? `Additional details: ${note}` : '',
      'Please share availability and next steps.',
    ]
      .filter(Boolean)
      .join('\n')
  }, [lang, name, category, note])

  const wa = whatsappUrl(message)

  return (
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
      <div>
        <ul className="space-y-5 text-sm md:text-base">
          <li>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold mb-1">
              {lang === 'hi' ? 'स्थान' : 'Location'}
            </p>
            <p className={isHi ? 'font-hindi' : ''}>{CONTACT.location}</p>
            <p className={`mt-2 text-xs text-cosmic/55 ${isHi ? 'font-hindi' : ''}`}>{t.contact.locationNote}</p>
          </li>
          <li>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold mb-1">{t.contact.call}</p>
            <a href={`tel:${CONTACT.phoneTel}`} className="inline-flex items-center gap-2 hover:text-plum">
              <Phone className="size-4 text-gold" />
              {CONTACT.phone}
            </a>
          </li>
          <li>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold mb-1">WhatsApp</p>
            <a
              href={whatsappUrl(lang === 'hi' ? 'नमस्ते, कृधा एस्ट्रो पॉइंट से संपर्क।' : 'Namaste, contacting Kridha Astro Point.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-plum"
            >
              <MessageCircle className="size-4 text-gold" />
              {CONTACT.whatsapp}
            </a>
          </li>
          <li>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold mb-1">{t.contact.email}</p>
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-plum">
              <Mail className="size-4 text-gold" />
              {CONTACT.email}
            </a>
          </li>
        </ul>
      </div>

      <form
        className="border border-sand bg-ivory p-6 md:p-8 space-y-5"
        onSubmit={(e) => {
          e.preventDefault()
          window.open(wa, '_blank', 'noopener,noreferrer')
        }}
      >
        <div>
          <label htmlFor="enquiry-category" className={`block text-sm mb-2 ${isHi ? 'font-hindi' : ''}`}>
            {t.contact.enquireCategory}
          </label>
          <select
            id="enquiry-category"
            value={categoryIndex}
            onChange={(e) => setCategoryIndex(Number(e.target.value))}
            className="w-full rounded-sm border border-sand bg-white px-3 py-3 text-sm outline-none focus:border-gold"
          >
            {t.contact.categories.map((cat, i) => (
              <option key={cat} value={i}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="enquiry-name" className={`block text-sm mb-2 ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi' ? 'नाम (वैकल्पिक)' : 'Name (optional)'}
          </label>
          <input
            id="enquiry-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-sm border border-sand bg-white px-3 py-3 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label htmlFor="enquiry-note" className={`block text-sm mb-2 ${isHi ? 'font-hindi' : ''}`}>
            {lang === 'hi' ? 'संदेश (वैकल्पिक)' : 'Message (optional)'}
          </label>
          <textarea
            id="enquiry-note"
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full rounded-sm border border-sand bg-white px-3 py-3 text-sm outline-none focus:border-gold resize-y"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button type="submit" variant="primary" className="flex-1">
            <MessageCircle className="size-4" />
            {t.contact.sendWhatsapp}
          </Button>
          <LinkButton to={`tel:${CONTACT.phoneTel}`} external variant="secondary" className="flex-1">
            <Phone className="size-4" />
            {t.contact.call}
          </LinkButton>
        </div>
      </form>
    </div>
  )
}
