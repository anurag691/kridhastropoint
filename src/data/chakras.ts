export type Chakra = {
  id: string
  number: number
  nameEn: string
  nameHi: string
  sanskrit: string
  color: string
  themeEn: string
  themeHi: string
  elementEn: string
  elementHi: string
  mantra: string
  descriptionEn: string
  descriptionHi: string
  practiceEn: string
  practiceHi: string
}

export const chakras: Chakra[] = [
  {
    id: 'muladhara',
    number: 1,
    nameEn: 'Root Chakra — Muladhara',
    nameHi: 'मूल चक्र — मूलाधार',
    sanskrit: 'मूलाधार',
    color: '#C0392B',
    themeEn: 'Grounding, stability and security',
    themeHi: 'स्थिरता, सुरक्षा और आधार',
    elementEn: 'Earth',
    elementHi: 'पृथ्वी',
    mantra: 'LAM',
    descriptionEn:
      'The foundation of the chakra system, traditionally associated with grounding, physical presence and a sense of safety.',
    descriptionHi:
      'चक्र प्रणाली का आधार, जो पारंपरिक रूप से स्थिरता, शारीरिक उपस्थिति और सुरक्षा की भावना से जुड़ा है।',
    practiceEn: 'Grounding meditation, awareness of the body and breath at the base of the spine.',
    practiceHi: 'शरीर और श्वास की जागरूकता के साथ मूलाधार पर ध्यान।',
  },
  {
    id: 'svadhisthana',
    number: 2,
    nameEn: 'Sacral Chakra — Svadhisthana',
    nameHi: 'स्वाधिष्ठान चक्र',
    sanskrit: 'स्वाधिष्ठान',
    color: '#E67E22',
    themeEn: 'Creativity, emotions and flow',
    themeHi: 'सृजनात्मकता, भावनाएँ और प्रवाह',
    elementEn: 'Water',
    elementHi: 'जल',
    mantra: 'VAM',
    descriptionEn:
      'Associated with emotional fluidity, creative expression and the capacity to experience life with openness.',
    descriptionHi:
      'भावनात्मक प्रवाह, सृजनात्मक अभिव्यक्ति और जीवन को खुलेपन से अनुभव करने की क्षमता से जुड़ा।',
    practiceEn: 'Gentle movement, creative visualisation and mindful emotional awareness.',
    practiceHi: 'कोमल गति, सृजनात्मक कल्पना और भावनात्मक जागरूकता।',
  },
  {
    id: 'manipura',
    number: 3,
    nameEn: 'Solar Plexus Chakra — Manipura',
    nameHi: 'मणिपूर चक्र',
    sanskrit: 'मणिपूर',
    color: '#F1C40F',
    themeEn: 'Confidence, personal discipline and willpower',
    themeHi: 'आत्मविश्वास, अनुशासन और इच्छाशक्ति',
    elementEn: 'Fire',
    elementHi: 'अग्नि',
    mantra: 'RAM',
    descriptionEn:
      'Traditionally linked with personal power, clarity of intention and disciplined action.',
    descriptionHi:
      'पारंपरिक रूप से व्यक्तिगत शक्ति, स्पष्ट संकल्प और अनुशासित कर्म से जुड़ा।',
    practiceEn: 'Breath awareness at the navel centre and intentional affirmation practices.',
    practiceHi: 'नाभि केंद्र पर श्वास जागरूकता और संकल्प अभ्यास।',
  },
  {
    id: 'anahata',
    number: 4,
    nameEn: 'Heart Chakra — Anahata',
    nameHi: 'अनाहत चक्र',
    sanskrit: 'अनाहत',
    color: '#27AE60',
    themeEn: 'Compassion, kindness and connection',
    themeHi: 'करुणा, दया और जुड़ाव',
    elementEn: 'Air',
    elementHi: 'वायु',
    mantra: 'YAM',
    descriptionEn:
      'The centre of compassion and relational awareness, bridging lower and higher centres of experience.',
    descriptionHi:
      'करुणा और संबंध जागरूकता का केंद्र, जो निम्न और उच्च अनुभवों को जोड़ता है।',
    practiceEn: 'Loving-kindness meditation and heart-centred breath practices.',
    practiceHi: 'मैत्री ध्यान और हृदय-केंद्रित श्वास अभ्यास।',
  },
  {
    id: 'vishuddha',
    number: 5,
    nameEn: 'Throat Chakra — Vishuddha',
    nameHi: 'विशुद्ध चक्र',
    sanskrit: 'विशुद्ध',
    color: '#3498DB',
    themeEn: 'Expression and communication',
    themeHi: 'अभिव्यक्ति और संवाद',
    elementEn: 'Space',
    elementHi: 'आकाश',
    mantra: 'HAM',
    descriptionEn:
      'Associated with truthful expression, listening and the clarity of spoken and unspoken communication.',
    descriptionHi:
      'सत्य अभिव्यक्ति, श्रवण और स्पष्ट संवाद से जुड़ा।',
    practiceEn: 'Mantra japa, mindful speech and silent listening practices.',
    practiceHi: 'मंत्र जप, सचेत वाणी और मौन श्रवण अभ्यास।',
  },
  {
    id: 'ajna',
    number: 6,
    nameEn: 'Third Eye Chakra — Ajna',
    nameHi: 'आज्ञा चक्र',
    sanskrit: 'आज्ञा',
    color: '#5B4B8A',
    themeEn: 'Reflection, awareness and intuition',
    themeHi: 'चिंतन, जागरूकता और अंतर्दृष्टि',
    elementEn: 'Mind / subtle awareness',
    elementHi: 'मन / सूक्ष्म जागरूकता',
    mantra: 'OM',
    descriptionEn:
      'Traditionally associated with inner vision, reflective awareness and intuitive understanding.',
    descriptionHi:
      'आंतरिक दृष्टि, चिंतनशील जागरूकता और अंतर्दृष्टि से जुड़ा।',
    practiceEn: 'Quiet contemplation between the eyebrows and OM meditation.',
    practiceHi: 'भ्रूमध्य पर मौन चिंतन और ॐ ध्यान।',
  },
  {
    id: 'sahasrara',
    number: 7,
    nameEn: 'Crown Chakra — Sahasrara',
    nameHi: 'सहस्रार चक्र',
    sanskrit: 'सहस्रार',
    color: '#9B59B6',
    themeEn: 'Spiritual awareness and transcendence',
    themeHi: 'आध्यात्मिक जागरूकता और अतिक्रमण',
    elementEn: 'Beyond the five-element framework',
    elementHi: 'पंच तत्वों से परे',
    mantra: 'Silence / OM',
    descriptionEn:
      'Associated with spiritual openness, contemplative stillness and a sense of connection beyond the personal self.',
    descriptionHi:
      'आध्यात्मिक खुलापन, मौन चिंतन और व्यक्तिगत स्व से परे जुड़ाव की भावना से जुड़ा।',
    practiceEn: 'Silent meditation and open awareness contemplation.',
    practiceHi: 'मौन ध्यान और खुली जागरूकता का चिंतन।',
  },
]

export const chakraModules = [
  { en: 'Module 1: Introduction to the Chakra System', hi: 'मॉड्यूल 1: चक्र प्रणाली का परिचय' },
  { en: 'Module 2: Understanding the Seven Chakras', hi: 'मॉड्यूल 2: सात चक्रों की समझ' },
  { en: 'Module 3: Chakra Meditation', hi: 'मॉड्यूल 3: चक्र ध्यान' },
  { en: 'Module 4: Traditional Bija Mantras', hi: 'मॉड्यूल 4: पारंपरिक बीज मंत्र' },
  { en: 'Module 5: Breathing and Awareness Practices', hi: 'मॉड्यूल 5: श्वास और जागरूकता अभ्यास' },
  { en: 'Module 6: Guided Visualisation', hi: 'मॉड्यूल 6: निर्देशित कल्पना' },
  { en: 'Module 7: Daily Spiritual Discipline', hi: 'मॉड्यूल 7: दैनिक आध्यात्मिक अनुशासन' },
  { en: 'Module 8: Integrated Practice and Reflection', hi: 'मॉड्यूल 8: एकीकृत अभ्यास और चिंतन' },
]
