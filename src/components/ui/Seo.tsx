import { Helmet } from 'react-helmet-async'

type SeoProps = {
  title: string
  description: string
  path?: string
}

const SITE = 'Kridha Astro Point'
const ORIGIN = typeof window !== 'undefined' ? window.location.origin : 'https://kridhaastropoint.example'

export function Seo({ title, description, path = '/' }: SeoProps) {
  const fullTitle = title.includes(SITE) ? title : `${title} | ${SITE}`
  const url = `${ORIGIN}${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <link rel="canonical" href={url} />
    </Helmet>
  )
}
