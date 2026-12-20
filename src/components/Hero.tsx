import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { artist } from '../config'
import { photo } from '../photos'
import { ease, Lines } from './ui'

const DURATION = 6500

const slides = [
  { p: photo('38'), pos: '62% 35%', caption: 'Ao vivo, no jardim' },
  { p: photo('44'), pos: '50% 60%', caption: 'A obra final' },
  { p: photo('25'), pos: '50% 30%', caption: 'O momento' },
  { p: photo('28'), pos: '40% 50%', caption: 'Durante a cerimônia' },
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [i, setI] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), DURATION)
    return () => clearTimeout(t)
  }, [i])

  // pré-carrega as próximas fotos
  useEffect(() => {
    slides.forEach((s) => {
      const im = new Image()
      im.src = s.p.lg
    })
  }, [])

  return (
    <section id="inicio" ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink text-paper">
      <motion.div style={{ y }} className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          >
            <motion.img
              src={slides[i].p.lg}
              alt={slides[i].p.alt}
              className="h-full w-full object-cover"
              style={{ objectPosition: slides[i].pos }}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1.02 }}
              transition={{ duration: DURATION / 1000 + 1.6, ease: 'linear' }}
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/35" />
      </motion.div>

      {/* cortina de entrada */}
      <motion.div
        className="absolute inset-0 z-20 bg-ink"
        initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        transition={{ duration: 1.2, delay: 0.2, ease }}
      />

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col justify-end px-6 pb-10 md:px-10 md:pb-14">
        <motion.p
          className="label mb-6 text-paper/80"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
        >
          Casamentos · Eventos · Pintura em tela e aquarela
        </motion.p>
        <h1 className="font-serif text-[clamp(3.2rem,9vw,9.5rem)] leading-[0.88] font-light tracking-[-0.02em]">
          <Lines inView={false} delay={1.1} lines={['A arte de', <em key="e">eternizar o</em>, 'grande dia']} />
        </h1>

        <div className="mt-10 flex items-end justify-between gap-6 border-t border-paper/25 pt-6">
          <motion.p
            className="max-w-sm text-sm leading-relaxed text-paper/80 md:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.7 }}
          >
            {artist.people.join(' e ')} pintam o seu casamento enquanto ele acontece. No fim da festa, o momento vira uma obra para a vida toda.
          </motion.p>

          <motion.div className="hidden items-end gap-8 md:flex" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.9 }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={i}
                className="label text-paper/80"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5 }}
              >
                {slides[i].caption}
              </motion.span>
            </AnimatePresence>
            <div className="flex gap-2">
              {slides.map((s, n) => (
                <button key={s.p.id} onClick={() => setI(n)} className="group py-3" aria-label={`Foto ${n + 1}`}>
                  <span className="relative block h-px w-12 overflow-hidden bg-paper/30">
                    {n === i && (
                      <motion.span
                        className="absolute inset-0 origin-left bg-paper"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: DURATION / 1000, ease: 'linear' }}
                      />
                    )}
                    {n < i && <span className="absolute inset-0 bg-paper/70" />}
                  </span>
                </button>
              ))}
            </div>
            <span className="label tabular-nums text-paper/80">
              0{i + 1} / 0{slides.length}
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
