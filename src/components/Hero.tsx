import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { artist } from '../config'
import { useIsDesktop } from '../hooks'
import { hiRes, photo } from '../photos'
import { easeOut, Lines } from './ui'

const DURATION = 7000

type Slide = { id: string; src: string; srcSet?: string; alt: string; pos: string; caption: string }

// Computador: só fotos deitadas em alta resolução
const desktopSlides: Slide[] = [
  { id: '44', ...hiRes('44'), alt: photo('44').alt, pos: '50% 50%', caption: 'A obra final' },
  { id: '41', ...hiRes('41'), alt: photo('41').alt, pos: '50% 45%', caption: 'O cenário da cerimônia' },
  { id: '32', ...hiRes('32'), alt: photo('32').alt, pos: '50% 50%', caption: 'Paisagem pintada' },
]

// Celular: fotos em pé, que preenchem a tela vertical
const mobileSlides: Slide[] = [
  { id: '38', src: photo('38').lg, alt: photo('38').alt, pos: '62% 35%', caption: 'Ao vivo, no jardim' },
  { id: '44', src: photo('44').lg, alt: photo('44').alt, pos: '50% 60%', caption: 'A obra final' },
  { id: '25', src: photo('25').lg, alt: photo('25').alt, pos: '50% 30%', caption: 'O momento' },
  { id: '28', src: photo('28').lg, alt: photo('28').alt, pos: '40% 50%', caption: 'Durante a cerimônia' },
]

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: easeOut },
})

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const desktop = useIsDesktop()
  const slides = desktop ? desktopSlides : mobileSlides
  const [index, setI] = useState(0)
  const i = index % slides.length
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), DURATION)
    return () => clearTimeout(t)
  }, [i, slides.length])

  // pré-carrega as outras fotos
  useEffect(() => {
    slides.forEach((s) => {
      const im = new Image()
      if (s.srcSet) {
        im.sizes = '100vw'
        im.srcset = s.srcSet
      }
      im.src = s.src
    })
  }, [slides])

  const s = slides[i]

  return (
    <section id="inicio" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink text-paper">
      {/* fotos: troca com fade, sem zoom */}
      <motion.div style={{ y }} className="absolute inset-0">
        <AnimatePresence initial={false}>
          {/* fora do HTML do build: lá não se sabe se a tela é celular ou computador */}
          {typeof window !== 'undefined' && (
            <motion.img
              key={s.id + (desktop ? 'd' : 'm')}
              src={s.src}
              srcSet={s.srcSet}
              sizes="100vw"
              alt={s.alt}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: s.pos }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* sombras para leitura: topo (menu), base (texto) e lateral esquerda no computador */}
      <motion.div className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
        <div className="absolute inset-y-0 left-0 hidden w-2/3 bg-gradient-to-r from-black/35 to-transparent md:block" />
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col justify-end px-6 pb-8 md:px-10 md:pb-12"
      >
        <div className="grid items-end gap-10 md:grid-cols-12">
          {/* texto principal */}
          <div className="md:col-span-7">
            <h1>
              <motion.span className="label block text-paper/75" {...fadeIn(0.3)}>
                Pintura ao vivo · Casamentos e eventos
              </motion.span>{' '}
              <span className="mt-5 block font-serif text-[clamp(2.7rem,5.4vw,5.75rem)] leading-[0.95] font-light tracking-[-0.015em]">
                <Lines inView={false} delay={0.4} lines={['A arte de eternizar', <em key="e">o seu grande dia</em>]} />
              </span>
            </h1>
            <motion.p className="mt-6 max-w-md leading-relaxed text-paper/80" {...fadeIn(0.9)}>
              {artist.people.join(' e ')} pintam o seu casamento enquanto ele acontece. No fim da festa, o momento vira uma obra para a vida
              toda.
            </motion.p>
            <motion.div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" {...fadeIn(1.1)}>
              <a href="#contato" className="label group inline-flex items-center gap-4 bg-paper px-7 py-4 text-ink transition-colors duration-300 hover:bg-bone">
                Consultar data
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </a>
              <a href="#portfolio" className="label group relative py-2 text-paper">
                Ver portfólio
                <span className="absolute bottom-0 left-0 h-px w-full origin-left bg-paper/60 transition-transform duration-500 group-hover:scale-x-50" />
              </a>
            </motion.div>
          </div>

          {/* lista das fotos (computador) */}
          <motion.ol className="hidden md:col-span-4 md:col-start-9 md:block" {...fadeIn(1.3)}>
            {slides.map((sl, n) => {
              const active = n === i
              return (
                <li key={sl.id} className="border-t border-paper/20 last:border-b">
                  <button
                    onClick={() => setI(n)}
                    className={`flex w-full items-center gap-5 py-4 text-left transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-60 hover:opacity-90'}`}
                    aria-label={`Mostrar foto: ${sl.caption}`}
                    aria-current={active}
                  >
                    <span className="label w-6 tabular-nums">0{n + 1}</span>
                    <span className="flex-1 font-serif text-xl">{sl.caption}</span>
                    <span className="relative h-px w-14 overflow-hidden bg-paper/25">
                      {active && (
                        <motion.span
                          key={i}
                          className="absolute inset-0 origin-left bg-paper"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: DURATION / 1000, ease: 'linear' }}
                        />
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </motion.ol>
        </div>

        {/* indicador no celular */}
        <motion.div className="mt-10 flex items-center justify-between md:hidden" {...fadeIn(1.3)}>
          <span className="label text-paper/70">{s.caption}</span>
          <div className="flex gap-1.5">
            {slides.map((sl, n) => (
              <button key={sl.id} onClick={() => setI(n)} className="py-3" aria-label={`Mostrar foto: ${sl.caption}`}>
                <span className={`block h-px transition-all duration-500 ${n === i ? 'w-8 bg-paper' : 'w-4 bg-paper/35'}`} />
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
