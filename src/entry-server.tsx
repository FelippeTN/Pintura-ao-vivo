import { renderToString } from 'react-dom/server'
import App from './App'
import { artist, instagramLink, siteUrl } from './config'
import { photos } from './photos'

// Usado só no build (prerender.mjs): entrega aos buscadores o texto pronto, sem depender de JavaScript.

export const html = renderToString(<App />)

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: `${artist.short} · ${artist.role}`, url: `${siteUrl}/`, inLanguage: 'pt-BR' },
    {
      '@type': 'Organization',
      name: `${artist.names} · ${artist.role}`,
      url: `${siteUrl}/`,
      image: `${siteUrl}/og.jpg`,
      telephone: `+${artist.whatsapp}`,
      sameAs: [instagramLink],
      areaServed: { '@type': 'Country', name: 'Brasil' },
      founder: artist.people.map((name) => ({ '@type': 'Person', name })),
      makesOffer: ['Tela pintada ao vivo em casamentos e eventos', 'Aquarelas dos convidados pintadas ao vivo'].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  ],
}

export const head = `<link rel="canonical" href="${siteUrl}/" />
    <meta property="og:url" content="${siteUrl}/" />
    <meta property="og:image" content="${siteUrl}/og.jpg" />
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`

export const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`

export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${siteUrl}/</loc>
${photos.map((p) => `    <image:image><image:loc>${siteUrl}${p.lg}</image:loc></image:image>`).join('\n')}
  </url>
</urlset>
`
