/**
 * Topic-matched imagery for Kridha Astro Point.
 * Each key is intentionally tied to a subject (not generic filler).
 */

export const images = {
  // Founder (local)
  founder: '/images/dr-dev-tiwari.jpg',

  // Atmosphere / brand
  hero: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=2400&q=85', // starry night sky
  orangeSky: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=2000&q=85', // cosmic orange dawn
  sunrise: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=85', // golden sunrise (Gayatri / Savitr)
  forestLight: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=85', // calm green nature

  // Vedic Astrology — academy classroom photo
  astrology: '/images/course-astrology.jpg',
  astrologyAlt: '/images/course-astrology.jpg',
  cosmos: '/images/course-astrology.jpg',

  // Numerology — academy classroom photo
  numerology: '/images/course-numerology.jpg',
  numerologyAlt: '/images/course-numerology.jpg',

  // Vastu — academy classroom photo
  vastu: '/images/course-vastu.jpg',
  vastuHome: '/images/course-vastu.jpg',
  vastuTemple: '/images/course-vastu.jpg',

  // Palmistry — client session photo (Pt. Dev Tiwari)
  palmistry: '/images/palmistry-session.jpg',
  palmistryAlt: '/images/palmistry-session.jpg',

  // Face Reading — Samudrika Shastra consultation photo
  faceReading: '/images/face-reading-samudrika.jpg',
  faceReadingAlt: '/images/face-reading-samudrika.jpg',

  // Seven Chakras — academy classroom photo
  chakras: '/images/course-chakras.jpg',
  chakrasAlt: '/images/course-chakras.jpg',
  meditation: '/images/course-chakras.jpg',

  // Reiki — academy classroom photo
  reiki: '/images/course-reiki.jpg',
  reikiAlt: '/images/course-reiki.jpg',
  wellness: '/images/course-reiki.jpg',

  // Mantra Sadhana — academy classroom photo
  mantra: '/images/course-mantra-sadhana.jpg',
  mantraAlt: '/images/course-mantra-sadhana.jpg',
  incense: '/images/course-mantra-sadhana.jpg',
  handsPrayer: '/images/course-sadhana-paath.jpg',

  // Gayatri Sadhana — academy classroom photo
  gayatri: '/images/course-gayatri-sadhana.jpg',
  gayatriAlt: '/images/course-gayatri-sadhana.jpg',
  templeLight: '/images/course-gayatri-sadhana.jpg',

  // Hanuman Sadhana — academy classroom photo
  hanuman: '/images/course-hanuman-sadhana.jpg',
  hanumanAlt: '/images/course-hanuman-sadhana.jpg',

  // Sadhana & Paath — academy classroom photo
  sadhanaPaath: '/images/course-sadhana-paath.jpg',
  sadhanaPaathAlt: '/images/course-sadhana-paath.jpg',


  // Learning / academy / study
  books: '/images/course-astrology.jpg',
  yogaStudio: '/images/course-astrology.jpg',
  candles: '/images/course-gayatri-sadhana.jpg',
  stoneTemple: '/images/course-vastu.jpg',
  quietRoom: '/images/course-mantra-sadhana.jpg',

  // Legacy aliases used across components
  heroAlt: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=2000&q=85',
  stars: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1600&q=85',
  meditationHands: 'https://images.unsplash.com/photo-1544367563-12146dfb8aae?auto=format&fit=crop&w=1400&q=85',
  architecture: '/images/course-vastu.jpg',
  home: '/images/course-vastu.jpg',
  lotusWater: '/images/course-numerology.jpg',
  skyDusk: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=1600&q=85',
  greenNature: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=85',
  oilLamp: '/images/course-gayatri-sadhana.jpg',
  numerologyDesk: '/images/course-numerology.jpg',
  palmClose: '/images/palmistry-session.jpg',
  chakraCalm: '/images/course-chakras.jpg',
  reikiHands: '/images/course-reiki.jpg',
  mantraBeads: '/images/course-mantra-sadhana.jpg',
  gayatriDawn: '/images/course-gayatri-sadhana.jpg',
} as const

/**
 * Classroom / academy photos — mapped from whiteboard course titles:
 * Vedic Astrology · Vedic Numerology · Vastu Shastra · Seven Chakras ·
 * Reiki Healing · Mantra Sadhana · Maa Gayatri Sadhana · Hanuman Sadhana ·
 * Sadhana & Paath Program · Karmakand (Purohitya)
 * Palmistry & Face Reading use consultation session photos.
 */
export const courseImages = {
  astrology: '/images/course-astrology.jpg',
  numerology: '/images/course-numerology.jpg',
  vastu: '/images/course-vastu.jpg',
  palmistry: images.palmistry,
  'face-reading': images.faceReading,
  chakras: '/images/course-chakras.jpg',
  reiki: '/images/course-reiki.jpg',
  'mantra-sadhana': '/images/course-mantra-sadhana.jpg',
  'gayatri-sadhana': '/images/course-gayatri-sadhana.jpg',
  'hanuman-sadhana': '/images/course-hanuman-sadhana.jpg',
  'sadhana-paath': '/images/course-sadhana-paath.jpg',
  karmakand: '/images/course-karmakand.jpg',
} as const

/** Gallery sorted by real topic categories */
export const galleryImages = [
  { src: images.founder, cat: 7, en: 'Pt. Dev Tiwari', hi: 'पं. देव तिवारी' },
  { src: courseImages.astrology, cat: 2, en: 'Basic & Advance Astrology', hi: 'बेसिक व एडवांस ज्योतिष' },
  { src: courseImages.numerology, cat: 2, en: 'Vedic Numerology Course', hi: 'वैदिक अंक ज्योतिष पाठ्यक्रम' },
  { src: courseImages.vastu, cat: 2, en: 'Vastu Shastra Course', hi: 'वास्तु शास्त्र पाठ्यक्रम' },
  { src: courseImages.chakras, cat: 2, en: 'Seven Chakras Course', hi: 'सात चक्र पाठ्यक्रम' },
  { src: courseImages.reiki, cat: 5, en: 'Reiki Healing Course', hi: 'रेकी हीलिंग पाठ्यक्रम' },
  { src: courseImages['mantra-sadhana'], cat: 1, en: 'Mantra Sadhana Program', hi: 'मंत्र साधना कार्यक्रम' },
  { src: courseImages['gayatri-sadhana'], cat: 1, en: 'Maa Gayatri Sadhana', hi: 'माँ गायत्री साधना' },
  { src: courseImages['hanuman-sadhana'], cat: 1, en: 'Hanuman Sadhana Program', hi: 'हनुमान साधना कार्यक्रम' },
  { src: courseImages['sadhana-paath'], cat: 1, en: 'Sadhana & Paath Program', hi: 'साधना व पाठ कार्यक्रम' },
  { src: courseImages.karmakand, cat: 2, en: 'Karmakand (Purohitya) Course', hi: 'कर्मकांड (पुरोहित्य) पाठ्यक्रम' },
  { src: images.palmistry, cat: 3, en: 'Palmistry consultation', hi: 'हस्तरेखा परामर्श' },
  { src: images.faceReading, cat: 3, en: 'Samudrika Shastra: Face Reading', hi: 'समुद्रिक शास्त्र: मुख लक्षण' },
  { src: images.books, cat: 6, en: 'Academy study space', hi: 'अकादमी अध्ययन स्थान' },
]
