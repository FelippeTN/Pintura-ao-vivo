# Pintura ao Vivo · Landing page

Landing page para pintura ao vivo em casamentos e eventos.
Feita com React, Vite, Tailwind CSS e Framer Motion.

## Rodar localmente

```bash
pnpm install
pnpm dev         # http://localhost:5173
pnpm build       # gera a pasta dist/ para publicar
```

## Personalizar

- `src/config.ts`: endereço do site (`siteUrl`, usado no SEO), nomes, valor mínimo, WhatsApp (só números, com DDI e DDD), e-mail, Instagram e cidade.
- `src/photos.ts`: lista de fotos do portfólio, com categoria (telas, aquarelas, bastidores,
  momentos), tamanho original e descrição. A ordem da lista é a ordem na galeria.

As fotos ficam em `public/fotos/`, cada uma em dois tamanhos: `ID-sm.webp` (900 px, miniaturas)
e `ID-lg.webp` (2200 px, tela cheia e ampliação). Para adicionar uma foto, gere os dois arquivos
e inclua uma linha em `src/photos.ts`.

O formulário de contato monta uma mensagem com os dados do evento e abre o WhatsApp das artistas.

## Publicar

Qualquer hospedagem de site estático serve (Vercel, Netlify, GitHub Pages, Cloudflare Pages):
comando de build `pnpm build`, pasta de saída `dist`.

O build também grava o conteúdo do site no HTML e gera `robots.txt`, `sitemap.xml` e os dados para
buscadores (`src/entry-server.tsx` e `prerender.mjs`). Título e descrição do Google ficam em `index.html`;
a imagem de compartilhamento é `public/og.jpg`.
