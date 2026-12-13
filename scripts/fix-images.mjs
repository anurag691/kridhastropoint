import fs from 'fs'

const courseImgs = [
  'courseImages.astrology',
  'courseImages.numerology',
  'courseImages.vastu',
  'courseImages.palmistry',
  'courseImages.chakras',
  'courseImages.reiki',
  "courseImages['mantra-sadhana']",
  "courseImages['gayatri-sadhana']",
]

let c = fs.readFileSync('src/data/courses.ts', 'utf8')
c = c.replace(/^import .* from '@\/data\/images'\r?\n\r?\n?/, '')
let n = 0
c = c.replace(/image:\s*\r?\n?\s*'https:\/\/[^']+'/g, () => `image: ${courseImgs[n++]}`)
c = `import { courseImages } from '@/data/images'\n\n${c}`
fs.writeFileSync('src/data/courses.ts', c)
console.log('courses', n)

const vedicImgs = ['images.cosmos', 'images.lotusWater', 'images.home', 'images.palmClose']
let v = fs.readFileSync('src/data/vedic.ts', 'utf8')
v = v.replace(/^import .* from '@\/data\/images'\r?\n\r?\n?/, '')
let m = 0
v = v.replace(/image:\s*\r?\n?\s*'https:\/\/[^']+'/g, () => `image: ${vedicImgs[m++]}`)
v = `import { images } from '@/data/images'\n\n${v}`
fs.writeFileSync('src/data/vedic.ts', v)
console.log('vedic', m)
