import { motion, useScroll, useTransform } from 'framer-motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { photo } from '../photos'
import { Img, Lines, SectionLabel } from './ui'

const steps = [
  { id: '41', n: 'I', title: 'O cenário', text: 'Chegamos cedo e estudamos a luz e o espaço da cerimônia.' },
  { id: '35', n: 'II', title: 'O cavalete', text: 'Montamos nosso canto perto da ação, sem atrapalhar ninguém.' },
  { id: '40', n: 'III', title: 'O momento', text: 'Observamos o casal e guardamos os gestos que importam.' },
  { id: '38', n: 'IV', title: 'As pinceladas', text: 'A tela ganha forma enquanto a festa acontece.' },
  { id: '36', n: 'V', title: 'A paleta', text: 'As cores saem do próprio dia: flores, céu, luzes.' },
  { id: '42', n: 'VI', title: 'Sob as luzes', text: 'Os convidados param, olham, comentam.' },
  { id: '43', n: 'VII', title: 'Os detalhes', text: 'Acabamentos finais com calma, no ateliê.' },
  { id: '44', n: 'VIII', title: 'A obra', text: 'Um casamento inteiro, guardado numa tela.' },
]

function useIsDesktop() {
  const [d, setD] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches)
  useLayoutEffect(() => {
    const m = window.matchMedia('(min-width: 768px)')
    const on = () => setD(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return d
}

function Card({ s, i }: { s: (typeof steps)[number]; i: number }) {
  const p = photo(s.id)
  const landscape = p.w > p.h
  return (
    <figure className={`shrink-0 snap-start ${landscape ? 'w-[80vw] md:w-[52vw]' : 'w-[68vw] md:w-[27vw]'} ${i % 2 ? 'md:mt-24' : ''}`}>
      <div className="img-bg h-[52vh] overflow-hidden md:h-[58vh]">
        <Img p={p} className="transition-transform duration-[1.5s] hover:scale-105" />
      </div>
      <figcaption className="mt-5 flex gap-5">
        <span className="font-serif text-2xl text-bronze italic">{s.n}</span>
        <span>
          <span className="block font-serif text-2xl">{s.title}</span>
          <span className="mt-1 block text-sm text-paper/60">{s.text}</span>
        </span>
      </figcaption>
    </figure>
  )
}

function Heading() {
  return (
    <div className="flex w-[80vw] shrink-0 flex-col justify-center md:w-[34vw]">
      <SectionLabel n="03" light>
        Processo
      </SectionLabel>
      <h2 className="mt-8 font-serif text-[clamp(2.6rem,4.6vw,5rem)] leading-[0.95] font-light">
        <Lines lines={['Um casamento,', <em key="e">do primeiro traço</em>, 'à obra final']} />
      </h2>
      <p className="mt-8 max-w-sm text-paper/60">Acompanhe uma tela do início ao fim, num casamento ao ar livre sob as luzes do jardim.</p>
    </div>
  )
}

export function Process() {
  const desktop = useIsDesktop()
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    if (!desktop || !track.current) return
    const el = track.current
    const measure = () => setDistance(el.scrollWidth - window.innerWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [desktop])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  if (!desktop) {
    return (
      <section id="processo" className="bg-forest py-24 text-paper">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-6">
          <Heading />
          {steps.map((s, i) => (
            <Card key={s.id} s={s} i={i} />
          ))}
          <span className="w-1 shrink-0" />
        </div>
      </section>
    )
  }

  return (
    <section id="processo" ref={section} className="relative bg-forest text-paper" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex w-max items-start gap-10 px-10 lg:gap-14">
          <Heading />
          {steps.map((s, i) => (
            <Card key={s.id} s={s} i={i} />
          ))}
        </motion.div>
        <div className="absolute inset-x-10 bottom-10 h-px bg-paper/15">
          <motion.div style={{ width: bar }} className="h-full bg-paper/70" />
        </div>
      </div>
    </section>
  )
}
