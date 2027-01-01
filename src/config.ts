// Edite aqui os dados da artista. Tudo no site lê deste arquivo.

// Endereço oficial do site, sem barra no final. Troque aqui se comprar um domínio próprio.
export const siteUrl = 'https://pintura-ao-vivo.vercel.app'

export const artist = {
  names: 'Janine Justen & Marcela Nalim',
  short: 'Janine & Marcela',
  people: ['Janine Justen', 'Marcela Nalim'],
  role: 'Pintura ao vivo',
  city: 'Casamentos e eventos em todo o Brasil',
  // Valor mínimo de qualquer contratação.
  minPrice: 'R$ 5.000',
  // Só números, com DDI + DDD. Ex.: 5511999999999
  whatsapp: '5521969048474',
  whatsappDisplay: '(21) 96904-8474',
  // Deixe vazio para esconder o e-mail no site.
  email: '',
  instagram: 'janine_justen_pinturaaovivo',
}

export const whatsappLink = (text = 'Olá! Vi seu site e quero saber mais sobre a pintura ao vivo.') =>
  `https://wa.me/${artist.whatsapp}?text=${encodeURIComponent(text)}`

export const instagramLink = `https://instagram.com/${artist.instagram}`
