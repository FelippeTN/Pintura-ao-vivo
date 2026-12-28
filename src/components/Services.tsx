import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { artist } from '../config'
import { photo, type Photo } from '../photos'
import { FadeUp, Img, Lines, RevealImage, SectionLabel } from './ui'

type Service = {
  n: string
  title: string[]
  text: string
  details: [string, string][]
  main: Photo
  detail: Photo
}

const services: Service[] = [
  {
    n: '01',
    title: ['Tela pintada', 'ao vivo'],
    text: 'A cena mais marcante do evento pintada em tela, diante dos convidados: o altar, a entrada, a primeira dança. Uma obra única que nasce no ritmo da festa.',
    details: [
      ['A obra', 'Uma obra de arte inspirada em uma história de amor'],
      ['Técnica', 'Óleo ou acrílica sobre tela especial'],
      ['Cena', 'Escolhida com o casal'],
      ['Entrega', 'Inclui retoques no ateliê'],
      ['Investimento', `A partir de ${artist.minPrice}`],
    ],
    main: photo('47'),
    detail: photo('43'),
  },
  {
    n: '02',
    title: ['Aquarelas', 'dos convidados'],
    text: 'Retratos em aquarela pintados na hora, durante a festa. Cada convidado leva para casa uma lembrança feita à mão, que ninguém mais tem.',
    details: [
      ['Técnica', 'Aquarela sobre papel 300g'],
      ['Ritmo', 'Durante todo o evento'],
      ['Para', 'Casais, famílias e amigos'],
      ['Investimento', `A partir de ${artist.minPrice}`],
    ],
    main: photo('50'),
    detail: photo('51'),
  },
]

function ServiceRow({ s, flip }: { s: Service; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [120, -120])

  return (
    <div ref={ref} className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
      <div className={`relative md:col-span-7 ${flip ? 'md:order-2 md:col-start-6' : ''}`}>
        <RevealImage p={s.main} size="lg" className="aspect-[4/5] md:aspect-[5/6]" from={flip ? 'right' : 'left'} />
        <motion.div
          style={{ y }}
          className={`img-bg absolute -bottom-16 hidden aspect-[3/4] w-[34%] overflow-hidden border-[10px] border-paper md:block ${flip ? '-left-16' : '-right-16'}`}
        >
          <Img p={s.detail} />
        </motion.div>
      </div>

      <div className={`md:col-span-4 ${flip ? 'md:order-1 md:col-start-1' : 'md:col-start-9'}`}>
        <FadeUp>
          <span className="font-serif text-7xl font-light text-bronze/60 italic md:text-8xl">{s.n}</span>
        </FadeUp>
        <h3 className="mt-4 font-serif text-5xl leading-[0.95] font-light md:text-6xl">
          <Lines lines={s.title} />
        </h3>
        <FadeUp delay={0.15}>
          <p className="mt-6 leading-relaxed text-stone">{s.text}</p>
          <dl className="mt-10 border-t border-ink/15">
            {s.details.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-ink/15 py-4">
                <dt className="label shrink-0 text-stone">{k}</dt>
                <dd className="text-right text-sm">{v}</dd>
              </div>
            ))}
          </dl>
          <a href="#contato" className="label group mt-10 inline-flex items-center gap-3">
            Solicitar orçamento
            <span className="h-px w-10 bg-ink transition-all duration-500 group-hover:w-16" />
          </a>
        </FadeUp>
      </div>
    </div>
  )
}

export function Services() {
  return (
    <section id="servicos" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel n="02">Serviços</SectionLabel>
          </div>
          <h2 className="font-serif text-[clamp(2.6rem,6vw,6rem)] leading-[0.95] font-light md:col-span-9">
            <Lines lines={['Duas formas de levar', <em key="e">arte para a sua festa</em>]} />
          </h2>
        </div>
        <div className="mt-24 flex flex-col gap-36 md:mt-36 md:gap-56">
          {services.map((s, i) => (
            <ServiceRow key={s.n} s={s} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
