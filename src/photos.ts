export type Category = 'telas' | 'aquarelas' | 'bastidores' | 'momentos'

export type Photo = {
  id: string
  cat: Category
  w: number
  h: number
  alt: string
  sm: string
  lg: string
}

// id, categoria, largura, altura, descrição
const raw: [string, Category, number, number, string][] = [
  ['44', 'telas', 2400, 1800, 'Tela finalizada: os noivos sob o arco de flores'],
  ['43', 'telas', 1800, 2400, 'Detalhe da pintura dos noivos'],
  ['47', 'telas', 2400, 1969, 'Tela da cerimônia no jardim'],
  ['05', 'telas', 1800, 2400, 'Tela vertical com os noivos entre as árvores'],
  ['32', 'telas', 2400, 1800, 'Paisagem pintada em tons de entardecer'],
  ['12', 'telas', 1800, 2400, 'Retrato dos noivos em meio às flores'],
  ['31', 'telas', 1041, 856, 'Casamento em casa de campo, pintado ao vivo'],
  ['42', 'telas', 1600, 2400, 'Tela no cavalete sob o varal de luzes'],
  ['20', 'telas', 1800, 2400, 'Paleta e tela do arco de flores'],
  ['06', 'telas', 1800, 2400, 'Tela e tintas no ateliê'],

  ['50', 'aquarelas', 1200, 1600, 'Aquarelas de convidados lado a lado'],
  ['51', 'aquarelas', 1125, 2000, 'Aquarela do casal'],
  ['10', 'aquarelas', 1800, 2400, 'Noivos segurando a aquarela feita na festa'],
  ['52', 'aquarelas', 1800, 2400, 'Retrato em aquarela de um casal de convidados'],
  ['49', 'aquarelas', 1200, 1600, 'Aquarelas sendo pintadas durante o evento'],
  ['07', 'aquarelas', 1800, 2400, 'Aquarela feita a partir da foto do casal'],
  ['53', 'aquarelas', 1800, 2400, 'Aquarela de convidados em tons de laranja'],
  ['48', 'aquarelas', 1800, 2400, 'Mesa de aquarelas na festa'],
  ['54', 'aquarelas', 1800, 2400, 'Aquarela de casal com vestido vermelho'],
  ['08', 'aquarelas', 1800, 2400, 'Aquarela de casal de convidados'],
  ['55', 'aquarelas', 1800, 2400, 'Aquarela de casal com vestido laranja'],
  ['11', 'aquarelas', 1800, 2400, 'Aquarelas expostas na mesa do evento'],
  ['18', 'aquarelas', 1077, 1615, 'Aquarelas pintadas à mesa'],

  ['38', 'bastidores', 1600, 2400, 'Pintando no jardim ao entardecer'],
  ['28', 'bastidores', 1600, 2400, 'Pintando durante a cerimônia na estufa'],
  ['02', 'bastidores', 1800, 2400, 'Pinceladas ao lado do espaço da cerimônia'],
  ['27', 'bastidores', 1600, 2400, 'Pintando entre os convidados'],
  ['33', 'bastidores', 1600, 2400, 'Pintura ao vivo no meio da vegetação'],
  ['01', 'bastidores', 1800, 2400, 'Paleta de tintas pronta para o evento'],
  ['13', 'bastidores', 1074, 1617, 'Pintando a paisagem do casamento'],
  ['36', 'bastidores', 1600, 2400, 'A paleta durante a festa'],
  ['26', 'bastidores', 1600, 2400, 'Paleta e pincel em movimento'],
  ['03', 'bastidores', 1800, 2400, 'Pintando de frente para a cerimônia'],
  ['35', 'bastidores', 1600, 2400, 'O cavalete montado no jardim'],
  ['14', 'bastidores', 1078, 710, 'Tela da casa de campo ganhando forma'],
  ['37', 'bastidores', 1600, 2400, 'Tintas e um drink durante a festa'],
  ['00', 'bastidores', 1800, 2400, 'Cavalete diante das cadeiras da cerimônia'],
  ['04', 'bastidores', 1800, 2400, 'A maleta de tintas'],
  ['39', 'bastidores', 1600, 2400, 'Mesa de tintas no jardim'],
  ['09', 'bastidores', 1800, 2400, 'Cavalete no espaço do evento'],
  ['19', 'bastidores', 1076, 1621, 'Mesa de aquarela à noite'],

  ['25', 'momentos', 1350, 2400, 'O beijo dos noivos no altar'],
  ['40', 'momentos', 1600, 2400, 'Os noivos de mãos dadas sob as luzes'],
  ['15', 'momentos', 1083, 762, 'Noivos se emocionando ao ver a tela'],
  ['41', 'momentos', 2400, 1600, 'O arco de flores da cerimônia'],
  ['16', 'momentos', 1075, 1621, 'Noivos sorrindo ao lado da tela'],
  ['24', 'momentos', 1350, 2400, 'Os noivos no altar'],
  ['23', 'momentos', 1350, 2400, 'Mãos dadas no altar'],
]

export const photos: Photo[] = raw.map(([id, cat, w, h, alt]) => ({
  id,
  cat,
  w,
  h,
  alt,
  sm: `/fotos/${id}-sm.webp`,
  lg: `/fotos/${id}-lg.webp`,
}))

// Fotos deitadas em alta resolução (originais de 2948 a 6720 px), para telas grandes.
export const hiResIds = ['32', '41', '44', '47'] as const
export type HiResId = (typeof hiResIds)[number]
export const isHiRes = (id: string): id is HiResId => (hiResIds as readonly string[]).includes(id)

export const hiRes = (id: HiResId) => ({
  src: `/fotos/${id}-hero-2880.webp`,
  srcSet: `/fotos/${id}-hero-1600.webp 1600w, /fotos/${id}-hero-2880.webp 2880w`,
})

const byId = Object.fromEntries(photos.map((p) => [p.id, p])) as Record<string, Photo>
export const photo = (id: string) => byId[id]

export const categories: { key: Category | 'todos'; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'telas', label: 'Telas' },
  { key: 'aquarelas', label: 'Aquarelas' },
  { key: 'bastidores', label: 'Bastidores' },
  { key: 'momentos', label: 'Momentos' },
]
