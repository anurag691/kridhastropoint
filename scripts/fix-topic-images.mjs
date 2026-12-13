import fs from 'fs'

function patch(path, replacements) {
  let s = fs.readFileSync(path, 'utf8')
  for (const [from, to] of replacements) {
    if (!s.includes(from)) {
      console.warn('miss', path, from.slice(0, 60))
      continue
    }
    s = s.split(from).join(to)
  }
  fs.writeFileSync(path, s)
  console.log('ok', path)
}

// Spiritual home cards
patch('src/components/home/SpiritualSection.tsx', [
  [
    `'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1100&q=80'`,
    `images.reiki`,
  ],
  [
    `'https://images.unsplash.com/photo-1604608672516-f1b9b1b370c4?auto=format&fit=crop&w=1100&q=80'`,
    `images.mantra`,
  ],
])

let spiritual = fs.readFileSync('src/components/home/SpiritualSection.tsx', 'utf8')
if (!spiritual.includes("from '@/data/images'")) {
  spiritual = `import { images } from '@/data/images'\n` + spiritual
  // also fix gayatri / sadhana media if hardcoded
  spiritual = spiritual.replace(
    /src=\{images\.templeLight\}|images\.templeLight/g,
    (m) => m,
  )
  fs.writeFileSync('src/components/home/SpiritualSection.tsx', spiritual)
}

// Ensure SpiritualSection uses images.gayatri for gayatri block and images.handsPrayer for sadhana
spiritual = fs.readFileSync('src/components/home/SpiritualSection.tsx', 'utf8')
spiritual = spiritual
  .replace(/images\.templeLight/g, 'images.gayatri')
  .replace(/images\.handsPrayer/g, 'images.handsPrayer')
fs.writeFileSync('src/components/home/SpiritualSection.tsx', spiritual)

patch('src/pages/SpiritualIndexPage.tsx', [
  [
    `image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80'`,
    'image: images.chakras',
  ],
  [
    `image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1000&q=80'`,
    'image: images.reiki',
  ],
  [
    `image: 'https://images.unsplash.com/photo-1604608672516-f1b9b1b370c4?auto=format&fit=crop&w=1000&q=80'`,
    'image: images.mantra',
  ],
  [
    `image: 'https://images.unsplash.com/photo-1478144592103-25e218a50043?auto=format&fit=crop&w=1000&q=80'`,
    'image: images.gayatri',
  ],
  [
    `image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1000&q=80'`,
    'image: images.handsPrayer',
  ],
])

let sip = fs.readFileSync('src/pages/SpiritualIndexPage.tsx', 'utf8')
if (!sip.includes("from '@/data/images'")) {
  sip = `import { images } from '@/data/images'\n` + sip
  fs.writeFileSync('src/pages/SpiritualIndexPage.tsx', sip)
}

const pagePatches = [
  [
    'src/pages/ChakrasPage.tsx',
    `image="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1600&q=80"`,
    'image={images.chakras}',
  ],
  [
    'src/pages/ReikiPage.tsx',
    `image="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1600&q=80"`,
    'image={images.reiki}',
  ],
  [
    'src/pages/MantraSadhanaPage.tsx',
    `image="https://images.unsplash.com/photo-1604608672516-f1b9b1b370c4?auto=format&fit=crop&w=1600&q=80"`,
    'image={images.mantra}',
  ],
  [
    'src/pages/GayatriSadhanaPage.tsx',
    `image="https://images.unsplash.com/photo-1478144592103-25e218a50043?auto=format&fit=crop&w=1600&q=80"`,
    'image={images.gayatri}',
  ],
  [
    'src/pages/VedicIndexPage.tsx',
    `image="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=80"`,
    'image={images.astrology}',
  ],
]

for (const [path, from, to] of pagePatches) {
  let s = fs.readFileSync(path, 'utf8')
  if (!s.includes("from '@/data/images'")) {
    s = `import { images } from '@/data/images'\n` + s
  }
  if (!s.includes(from)) console.warn('page miss', path)
  else s = s.split(from).join(to)
  fs.writeFileSync(path, s)
  console.log('page', path)
}

// About pillars: Vedic knowledge = astrology, Spiritual = chakras/meditation, Learning = books
patch('src/components/home/AboutSection.tsx', [
  ['image: images.cosmos', 'image: images.astrology'],
  ['image: images.meditation', 'image: images.chakras'],
  ['image: images.forestLight', 'image: images.books'],
])

// Why: map differentiators to topic visuals
fs.writeFileSync(
  'src/components/home/WhySection.tsx',
  `import { Section, SectionHeader } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Media } from '@/components/ui/Media'
import { useLanguage } from '@/context/LanguageContext'
import { images } from '@/data/images'

const whyImages = [
  images.astrology, // Integrated Vedic Knowledge
  images.founder, // Personal Guidance
  images.books, // Structured Learning
  images.yogaStudio, // Live theory + practical
  images.mantra, // Hindi English / practice
  images.handsPrayer, // Compassion ethical
]

export function WhySection() {
  const { t, isHi } = useLanguage()

  return (
    <Section tone="mist" className="!py-24 md:!py-32">
      <Reveal>
        <SectionHeader title={t.why.heading} align="center" />
      </Reveal>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {t.why.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <article className="group relative min-h-[16rem] overflow-hidden rounded-2xl">
              <Media src={whyImages[i]} className="absolute inset-0" imgClassName="group-hover:scale-105" veil="bottom" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-orange/10" />
              <div className="absolute inset-x-0 bottom-0 z-[2] p-6">
                <p className="label-mono mb-2 text-orange-soft">0{i + 1}</p>
                <h3 className={\`font-display text-2xl text-cream \${isHi ? 'font-hindi' : ''}\`}>{item.title}</h3>
                <p className={\`mt-2 text-sm text-peach/85 \${isHi ? 'font-hindi' : ''}\`}>{item.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
`,
)

// Hero background = starry sky (astrology brand), keep founder photo
patch('src/components/home/Hero.tsx', [
  ['src={images.orangeSky}', 'src={images.hero}'],
])

// Spiritual section gayatri banner
let sp = fs.readFileSync('src/components/home/SpiritualSection.tsx', 'utf8')
sp = sp.replace(/<Media src=\{images\.gayatri\}/g, '<Media src={images.gayatri}')
if (sp.includes('images.templeLight') || sp.includes('Gayatri')) {
  // already may use templeLight in gayatri block - force gayatri dawn
  sp = sp.replace(
    /Reveal className="mt-8 relative min-h-[\s\S]*?gayatriCta[\s\S]*?<\/Reveal>/,
    (block) => block.replace(/images\.\w+/g, (m) => (m.includes('gayatri') || m.includes('Link') ? m : m)),
  )
}
// Replace first Media in gayatri-looking block: look for plum overlay section
sp = sp.replace(
  /<Media src=\{images\.\w+\} className="absolute inset-0" veil="side" \/>\s*\n\s*<div className="absolute inset-0 bg-plum/,
  `<Media src={images.gayatri} className="absolute inset-0" veil="side" />\n          <div className="absolute inset-0 bg-grove`,
)
sp = sp.replace(
  /<Media src=\{images\.\w+\} className="absolute inset-0 opacity-90" veil="side" \/>/,
  `<Media src={images.handsPrayer} className="absolute inset-0 opacity-90" veil="side" />`,
)
fs.writeFileSync('src/components/home/SpiritualSection.tsx', sp)

console.log('done topic images')
