# Pintura ao Vivo · Landing page

Landing page para pintura ao vivo em casamentos e eventos.
Feita com React, Vite, Tailwind CSS e Framer Motion.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/ para publicar
```

## Personalizar

Quase tudo fica em `src/config.ts`:

- `artist`: nome, WhatsApp (só números, com DDI e DDD), e-mail, Instagram e cidade.
- `img`: fotos usadas no topo, no "sobre", nos serviços e no "antes e depois".
- `gallery`: fotos da galeria, na ordem em que aparecem.

As fotos ficam em `public/fotos/`. Para trocar uma foto, substitua o arquivo mantendo o nome,
ou adicione um novo e inclua na lista do `config.ts`.

O formulário de contato monta uma mensagem com os dados do evento e abre o WhatsApp da artista.

## Publicar

Qualquer hospedagem de site estático serve (Vercel, Netlify, GitHub Pages, Cloudflare Pages):
comando de build `npm run build`, pasta de saída `dist`.
