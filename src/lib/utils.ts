export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export function whatsappUrl(message: string) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/919716548326?text=${encoded}`
}

export const CONTACT = {
  brand: 'Kridha Astro Point',
  founder: 'Pt. Dev Tiwari',
  location: 'Sector 75, Greater Faridabad, Haryana, India',
  phone: '+91 97165 48326',
  phoneTel: '+919716548326',
  whatsapp: '+91 97165 48326',
  email: 'kridhastropoint@gmail.com',
  philosophy: {
    en: 'Ancient Wisdom. Conscious Living. Spiritual Growth.',
    hi: 'प्राचीन ज्ञान, आध्यात्मिक चेतना और जीवन में सकारात्मक परिवर्तन।',
  },
  closing: {
    en: 'Explore Wisdom. Embrace Awareness. Begin Your Journey.',
    hi: 'ज्ञान से जागरूकता तक — एक आध्यात्मिक यात्रा।',
  },
} as const

export const DISCLAIMER = {
  en: 'Astrology, numerology, Vastu, palmistry, face reading, chakra concepts, Reiki and spiritual practices are presented as traditional, cultural, educational or complementary spiritual disciplines. They are not substitutes for professional medical, psychological, legal or financial advice. Spiritual practices and wellness experiences are not guaranteed to diagnose, prevent or cure any medical condition.',
  hi: 'ज्योतिष, अंक ज्योतिष, वास्तु, हस्तरेखा, मुख लक्षण, चक्र अवधारणाएँ, रेकी और आध्यात्मिक अभ्यास पारंपरिक, सांस्कृतिक, शैक्षिक या पूरक आध्यात्मिक विधाओं के रूप में प्रस्तुत हैं। ये चिकित्सा, मनोवैज्ञानिक, कानूनी या वित्तीय सलाह का विकल्प नहीं हैं। आध्यात्मिक अभ्यास किसी भी चिकित्सा स्थिति का निदान, रोकथाम या उपचार करने की गारंटी नहीं देते।',
} as const
