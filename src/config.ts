// Edite aqui os dados da artista. Tudo no site lê deste arquivo.

export const artist = {
  // Nome lido na assinatura das aquarelas: confirme a grafia.
  name: 'Marcela Simões',
  brand: 'Pintura ao Vivo',
  city: 'Atende casamentos e eventos em todo o Brasil',
  // Só números, com DDI + DDD. Ex.: 5511999999999
  whatsapp: '5500000000000',
  email: 'contato@seudominio.com.br',
  instagram: 'seuinstagram',
}

export type Photo = { src: string; alt: string }

const f = (name: string, alt: string): Photo => ({ src: `/fotos/${name}.jpg`, alt })

// Fotos usadas em seções específicas
export const img = {
  heroFront: f('artista-pintando-jardim', 'Artista pintando uma tela ao vivo no jardim'),
  heroBack: f('tela-jardim-vertical', 'Tela finalizada com os noivos no jardim'),
  about: f('artista-no-cerimonial', 'Artista pintando ao lado da cerimônia'),
  momentReal: f('momento-real-noivos', 'Noivos de mãos dadas sob o arco de flores'),
  momentArt: f('tela-noivos-arco', 'A mesma cena transformada em pintura'),
  serviceCanvas: f('tela-cerimonia-arco', 'Tela da cerimônia pintada ao vivo'),
  serviceWatercolor: f('aquarelas-convidados', 'Aquarelas dos convidados pintadas durante a festa'),
}

// Galeria (a ordem aqui é a ordem no site)
export const gallery: Photo[] = [
  f('obra-final-arco', 'Obra final da cerimônia sob o arco de flores'),
  f('noivos-com-aquarela', 'Noivos segurando a aquarela feita na festa'),
  f('noivos-surpresa-tela', 'Noivos se emocionando ao ver a tela'),
  f('retrato-noivos-flores', 'Retrato dos noivos no cavalete entre flores'),
  f('tela-casa-de-campo', 'Tela de casamento em casa de campo'),
  f('pintando-entre-convidados', 'Pintando ao vivo entre os convidados'),
  f('aquarela-beijo', 'Aquarela do casal'),
  f('tela-luzes-noite', 'Tela no cavalete sob o varal de luzes'),
  f('aquarela-casal-verde', 'Aquarela de convidados'),
  f('noivos-sorrindo-tela', 'Noivos sorrindo ao lado da tela'),
  f('paleta-estufa', 'Paleta e tela em casamento na estufa'),
  f('aquarela-ao-vivo-evento', 'Aquarelas sendo pintadas durante o evento'),
  f('pintando-paisagem', 'Pintura da paisagem do evento'),
  f('aquarela-casal-vermelho', 'Aquarela de casal de convidados'),
  f('paleta-e-drink', 'Paleta de tintas durante a festa'),
]

export const whatsappLink = (text = 'Olá! Vi seu site e quero saber mais sobre a pintura ao vivo 🎨') =>
  `https://wa.me/${artist.whatsapp}?text=${encodeURIComponent(text)}`
