import assert from 'node:assert/strict'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { head, html, robots, sitemap } from './dist-ssr/entry-server.js'

const root = '<div id="root"></div>'
const page = readFileSync('dist/index.html', 'utf8')
assert(page.includes(root) && page.includes('</head>'), 'index.html mudou: ajuste prerender.mjs')
assert(html.includes('<h1'), 'o conteúdo do site não foi gerado')

// Funções no replace: o texto tem "R$", que seria lido como padrão especial.
writeFileSync(
  'dist/index.html',
  page.replace('</head>', () => `  ${head}\n  </head>`).replace(root, () => `<div id="root">${html}</div>`),
)
writeFileSync('dist/robots.txt', robots)
writeFileSync('dist/sitemap.xml', sitemap)
rmSync('dist-ssr', { recursive: true })
