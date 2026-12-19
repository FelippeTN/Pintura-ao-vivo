import { motion, useScroll, useTransform } from 'framer-motion'
import { Check, MoveRight } from 'lucide-react'
import { useRef } from 'react'
import { img } from '../config'
import { Photo, Reveal, SectionHeading } from './ui'

const services = [
  {
    photo: img.serviceCanvas,
    tag: 'a estrela da festa',
    title: 'Tela pintada ao vivo',
    text: 'Pinto em tela a cena mais marcante do evento: a cerimônia, o altar, a entrada ou a primeira dança. Os convidados acompanham a obra nascer.',
    items: ['Tinta a óleo / acrílica sobre tela', 'Cena escolhida junto com vocês', 'Acabamento final no ateliê'],
    tone: 'bg-clay',
  },
  {
    photo: img.serviceWatercolor,
    tag: 'a lembrancinha que emociona',
    title: 'Aquarelas dos convidados',
    text: 'Durante a festa, pinto retratos em aquarela dos convidados. Cada um leva para casa uma arte feita na hora, só sua.',
    items: ['Retratos de casais, famílias e amigos', 'Feitos na hora, em poucos minutos', 'Lembrança única e afetiva'],
    tone: 'bg-sage-deep',
  },
]

export function Services() {
  return (
    <section id="servicos" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          kicker="duas formas de encantar"
          title="Arte ao vivo"
          highlight="para o seu evento"
          text="Escolha uma das experiências ou combine as duas para uma festa ainda mais memorável."
        />
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.15}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="group h-full overflow-hidden rounded-[2rem] bg-linen shadow-[0_24px_50px_-30px_rgba(59,42,34,0.45)]"
              >
                <div className="relative overflow-hidden">
                  <Photo src={s.photo.src} alt={s.photo.alt} className="aspect-[5/4]" imgClassName="transition-transform duration-[1.2s] group-hover:scale-105" />
                  <span className={`absolute top-5 left-5 rotate-[-3deg] rounded-full ${s.tone} px-4 py-1 font-hand text-xl text-cream shadow`}>{s.tag}</span>
                </div>
                <div className="p-7 md:p-9">
                  <h3 className="font-display text-3xl font-medium">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-cocoa">{s.text}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-center gap-3 text-espresso">
                        <span className="grid size-6 place-items-center rounded-full bg-cream text-clay">
                          <Check className="size-3.5" />
                        </span>
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a href="#contato" className="mt-7 inline-flex items-center gap-2 font-semibold text-clay-deep">
                    Quero esse <MoveRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function MomentToArt() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const leftRot = useTransform(scrollYProgress, [0, 1], [-10, -2])
  const rightRot = useTransform(scrollYProgress, [0, 1], [10, 3])
  const leftX = useTransform(scrollYProgress, [0, 0.5], [-60, 0])
  const rightX = useTransform(scrollYProgress, [0, 0.5], [60, 0])

  return (
    <section ref={ref} className="relative overflow-hidden bg-espresso py-24 text-cream md:py-32">
      <div aria-hidden className="absolute -top-32 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-honey/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-hand text-2xl text-honey">o antes e o depois</p>
          <h2 className="mt-1 font-display text-4xl leading-tight font-medium text-balance md:text-5xl">
            Do momento real <em className="text-clay">para a tela</em>
          </h2>
          <p className="mt-5 text-lg text-cream/70">Um instante que passa em segundos, guardado em pinceladas para sempre.</p>
        </Reveal>

        <div className="mt-16 flex flex-col items-center justify-center gap-6 md:flex-row md:gap-0">
          <motion.figure style={{ rotate: leftRot, x: leftX }} className="w-64 rounded-2xl bg-cream p-3 pb-12 shadow-2xl md:w-80">
            <Photo src={img.momentReal.src} alt={img.momentReal.alt} className="aspect-[3/4] rounded-xl" />
            <figcaption className="mt-3 text-center font-hand text-2xl text-cocoa">o momento</figcaption>
          </motion.figure>

          <div className="z-10 -my-2 md:-mx-6 md:my-0">
            <svg viewBox="0 0 120 60" className="h-14 w-28 rotate-90 text-honey md:rotate-0" aria-hidden>
              <motion.path
                d="M5 40 C 35 5, 75 5, 108 30 M 96 18 L 110 31 L 93 38"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 }}
              />
            </svg>
          </div>

          <motion.figure style={{ rotate: rightRot, x: rightX }} className="w-64 rounded-2xl bg-cream p-3 pb-12 shadow-2xl md:w-80">
            <Photo src={img.momentArt.src} alt={img.momentArt.alt} className="aspect-[3/4] rounded-xl" />
            <figcaption className="mt-3 text-center font-hand text-2xl text-cocoa">a obra ♡</figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}
