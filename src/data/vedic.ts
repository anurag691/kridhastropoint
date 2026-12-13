import { images } from '@/data/images'

export type VedicService = {
  id: string
  number: string
  slug: string
  titleEn: string
  titleHi: string
  hindiLabel: string
  descriptionEn: string
  descriptionHi: string
  servicesEn: string[]
  servicesHi: string[]
  ctaEn: string
  ctaHi: string
  image: string
  path: string
}

export const vedicServices: VedicService[] = [
  {
    id: 'astrology',
    number: '01',
    slug: 'astrology',
    titleEn: 'Vedic Astrology — Jyotish Shastra',
    titleHi: 'वैदिक ज्योतिष — ज्योतिष शास्त्र',
    hindiLabel: 'ज्योतिष शास्त्र एवं जन्म कुंडली विश्लेषण',
    descriptionEn:
      'Explore the traditional wisdom of Vedic astrology through a detailed study of the Janma Kundali, planetary placements, Rashis, Nakshatras, houses, Dashas and transits.',
    descriptionHi:
      'जन्म कुंडली, ग्रह स्थिति, राशि, नक्षत्र, भाव, दशा और गोचर के विस्तृत अध्ययन के माध्यम से वैदिक ज्योतिष की पारंपरिक ज्ञान परंपरा को समझें।',
    servicesEn: [
      'Janma Kundali Analysis',
      'Planetary Position Interpretation',
      'Nakshatra Analysis',
      'Vimshottari Dasha Study',
      'Career and Marriage Guidance',
      'Kundali Matching and Gun Milan',
      'Muhurta Consultation',
      'Traditional Remedial Guidance',
    ],
    servicesHi: [
      'जन्म कुंडली विश्लेषण',
      'ग्रह स्थिति व्याख्या',
      'नक्षत्र विश्लेषण',
      'विंशोत्तरी दशा अध्ययन',
      'करियर और विवाह मार्गदर्शन',
      'कुंडली मिलान और गुण मिलान',
      'मुहूर्त परामर्श',
      'पारंपरिक उपचार मार्गदर्शन',
    ],
    ctaEn: 'Book Jyotish Consultation',
    ctaHi: 'ज्योतिष परामर्श बुक करें',
    image: images.astrology,
    path: '/vedic-sciences/astrology',
  },
  {
    id: 'numerology',
    number: '02',
    slug: 'numerology',
    titleEn: 'Numerology — Ank Jyotish',
    titleHi: 'अंक ज्योतिष',
    hindiLabel: 'अंक ज्योतिष एवं नाम विश्लेषण',
    descriptionEn:
      'Explore traditional numerological systems through your date of birth, name and numerical patterns.',
    descriptionHi:
      'जन्म तिथि, नाम और संख्यात्मक स्वरूपों के माध्यम से पारंपरिक अंक ज्योतिष प्रणालियों को समझें।',
    servicesEn: [
      'Mulank Analysis',
      'Bhagyank Analysis',
      'Lo Shu Grid',
      'Name Numerology',
      'Business Name Analysis',
      'Mobile Number Interpretation',
      'Personal Year Cycles',
    ],
    servicesHi: [
      'मूलांक विश्लेषण',
      'भाग्यांक विश्लेषण',
      'लो शू ग्रिड',
      'नाम अंक ज्योतिष',
      'व्यवसाय नाम विश्लेषण',
      'मोबाइल नंबर व्याख्या',
      'व्यक्तिगत वर्ष चक्र',
    ],
    ctaEn: 'Book Numerology Consultation',
    ctaHi: 'अंक ज्योतिष परामर्श बुक करें',
    image: images.numerology,
    path: '/vedic-sciences/numerology',
  },
  {
    id: 'vastu',
    number: '03',
    slug: 'vastu',
    titleEn: 'Vastu Shastra',
    titleHi: 'वास्तु शास्त्र',
    hindiLabel: 'वास्तु शास्त्र एवं दिशात्मक संतुलन',
    descriptionEn:
      'Understand traditional Vastu principles and their application to residential, commercial and working environments.',
    descriptionHi:
      'पारंपरिक वास्तु सिद्धांतों और आवासीय, व्यावसायिक व कार्यस्थल वातावरण में उनके अनुप्रयोग को समझें।',
    servicesEn: [
      'Residential Vastu',
      'Commercial Vastu',
      '16-Direction Analysis',
      'Floor Plan Consultation',
      'Entrance and Room Placement',
      'Kitchen and Bedroom Vastu',
      'Office and Business Vastu',
      'Non-Demolition Recommendations',
    ],
    servicesHi: [
      'आवासीय वास्तु',
      'व्यावसायिक वास्तु',
      '16-दिशा विश्लेषण',
      'फ्लोर प्लान परामर्श',
      'प्रवेश और कक्ष स्थान',
      'रसोई और शयनकक्ष वास्तु',
      'कार्यालय और व्यवसाय वास्तु',
      'बिना तोड़-फोड़ सुझाव',
    ],
    ctaEn: 'Request Vastu Consultation',
    ctaHi: 'वास्तु परामर्श अनुरोध करें',
    image: images.vastu,
    path: '/vedic-sciences/vastu',
  },
  {
    id: 'palmistry',
    number: '04',
    slug: 'palmistry',
    titleEn: 'Palmistry — Hastrekha Vigyan',
    titleHi: 'हस्तरेखा विज्ञान',
    hindiLabel: 'हस्तरेखा एवं हस्त परीक्षण',
    descriptionEn:
      'Study the traditional art of palmistry through hand structure, mounts, major lines, minor markings and classical interpretations.',
    descriptionHi:
      'हस्त संरचना, पर्वत, मुख्य रेखाएँ, गौण चिह्न और शास्त्रीय व्याख्याओं के माध्यम से पारंपरिक हस्तरेखा कला का अध्ययन करें।',
    servicesEn: [
      'Major Palm Lines',
      'Minor Palm Lines',
      'Planetary Mounts',
      'Hand Shape Analysis',
      'Traditional Palmistry Interpretation',
    ],
    servicesHi: [
      'मुख्य हस्त रेखाएँ',
      'गौण हस्त रेखाएँ',
      'ग्रहीय पर्वत',
      'हस्त आकार विश्लेषण',
      'पारंपरिक हस्तरेखा व्याख्या',
    ],
    ctaEn: 'Book Palmistry Reading',
    ctaHi: 'हस्तरेखा वाचन बुक करें',
    image: images.palmistry,
    path: '/vedic-sciences/palmistry',
  },
  {
    id: 'face-reading',
    number: '05',
    slug: 'face-reading',
    titleEn: 'Samudrika Shastra: Face Reading',
    titleHi: 'समुद्रिक शास्त्र: मुख लक्षण',
    hindiLabel: 'मुख लक्षण एवं चेहरे का पारंपरिक अध्ययन',
    descriptionEn:
      'Explore traditional face reading through facial structure, forehead, eyes, nose, lips, chin and classical Mukh Lakshan interpretations as a cultural and educational guidance practice.',
    descriptionHi:
      'मुख संरचना, ललाट, नेत्र, नासिका, ओष्ठ, चिबुक और शास्त्रीय मुख लक्षण व्याख्याओं के माध्यम से पारंपरिक चेहरा वाचन का सांस्कृतिक व शैक्षिक मार्गदर्शन अभ्यास के रूप में अन्वेषण करें।',
    servicesEn: [
      'Facial Structure Overview',
      'Forehead and Brow Study',
      'Eye and Gaze Interpretation',
      'Nose and Cheek Analysis',
      'Lips, Chin and Jaw Study',
      'Traditional Mukh Lakshan Guidance',
    ],
    servicesHi: [
      'मुख संरचना अवलोकन',
      'ललाट और भ्रू अध्ययन',
      'नेत्र और दृष्टि व्याख्या',
      'नासिका और गाल विश्लेषण',
      'ओष्ठ, चिबुक और जबड़ा अध्ययन',
      'पारंपरिक मुख लक्षण मार्गदर्शन',
    ],
    ctaEn: 'Book Face Reading Consultation',
    ctaHi: 'मुख लक्षण परामर्श बुक करें',
    image: images.faceReading,
    path: '/vedic-sciences/face-reading',
  },
]
