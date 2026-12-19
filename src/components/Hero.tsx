import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Heart, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { img, whatsappLink } from '../config'
import { BrushUnderline, ease, Photo } from './ui'

const words = ['Seu', 'grande', 'dia,']

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yBack = useTransform(scrollYProgress, [0, 1], [0, -60])
  const yFront = useTransform(scrollYProgress, [0, 1], [0, -140])
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 2])

  return (
    <section id="inicio" ref={ref} className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      {/* manchas de tinta ao fundo */}
      <motion.div
        aria-hidden
        className="absolute -top-24 -right-32 size-[520px] rounded-full bg-honey/25 blur-3xl"
        animate={{ scale: [1, 1.08, 1], x: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-0 -left-40 size-[460px] rounded-full bg-sage/25 blur-3xl"
        animate={{ scale: [1, 1.12, 1], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-[1.15fr_1fr] md:px-8">
        <div>
          <motion.p
            initial={{ opacity: 0, rotate: -6, y: 10 }}
            animate={{ opacity: 1, rotate: -3, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="inline-flex items-center gap-2 rounded-full bg-linen px-4 py-1.5 font-hand text-xl text-clay-deep"
          >
            <Sparkles className="size-4" /> arte acontecendo diante dos seus olhos
          </motion.p>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,5.4vw,4.3rem)] leading-[1.02] font-medium tracking-tight text-balance">
            {words.map((w, i) => (
              <motion.span
                key={w}
                className="mr-[0.25em] inline-block"
                initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
              >
                {w}
              </motion.span>
            ))}
            <br />
            <motion.span
              className="relative inline-block whitespace-nowrap italic text-clay"
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.55, ease }}
            >
              pintado ao vivo.
              <BrushUnderline className="absolute -bottom-4 left-0 h-4 w-full" color="var(--color-sage)" />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease }}
            className="mt-7 max-w-lg text-lg leading-relaxed text-pretty text-cocoa"
          >
            Enquanto vocês dançam, brindam e se emocionam, uma tela ganha vida no meio da festa. No final, vocês levam para casa uma obra de
            arte única do momento mais especial da vida.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 rounded-full bg-clay px-7 py-4 font-semibold text-cream shadow-[0_14px_30px_-12px_rgba(156,90,60,0.7)] transition hover:-translate-y-0.5 hover:bg-clay-deep"
            >
              <Heart className="size-4 transition-transform group-hover:scale-125" /> Reservar minha data
            </a>
            <a href="#galeria" className="inline-flex items-center gap-2 rounded-full px-5 py-4 font-semibold text-espresso hover:bg-linen">
              Ver obras <ArrowDown className="size-4" />
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cocoa"
          >
            {['Casamentos', 'Noivados', '15 anos', 'Eventos corporativos'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-honey" /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* colagem de telas */}
        <div className="relative mx-auto h-[460px] w-full max-w-[440px] md:h-[560px]">
          <motion.div
            style={{ y: yBack }}
            initial={{ opacity: 0, x: 40, rotate: 8 }}
            animate={{ opacity: 1, x: 0, rotate: 6 }}
            transition={{ duration: 1.1, delay: 0.4, ease }}
            className="absolute top-0 right-0 w-[58%] rounded-2xl bg-white p-2.5 pb-10 shadow-xl"
          >
            <Photo src={img.heroBack.src} alt={img.heroBack.alt} className="aspect-[4/5] rounded-xl" />
            <span className="absolute bottom-2.5 left-0 w-full text-center font-hand text-lg text-cocoa">a obra pronta</span>
          </motion.div>

          <motion.div
            style={{ y: yFront, rotate }}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease }}
            className="absolute top-16 left-0 w-[68%] rounded-2xl bg-white p-3 pb-12 shadow-2xl md:top-20"
          >
            <Photo src={img.heroFront.src} alt={img.heroFront.alt} className="aspect-[4/5] rounded-xl" />
            <span className="absolute bottom-3 left-0 w-full text-center font-hand text-xl text-cocoa">pintando no meio da festa ♡</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.1, ease }}
            className="absolute right-2 bottom-4 md:bottom-10"
          >
            <motion.a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              className="grid size-28 place-items-center rounded-full bg-sage text-cream shadow-lg"
              aria-label="Chamar no WhatsApp"
            >
              <svg viewBox="0 0 100 100" className="size-full">
                <defs>
                  <path id="circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                </defs>
                <text fontSize="10" fill="currentColor" fontWeight="700">
                  <textPath href="#circle" textLength="222" lengthAdjust="spacing">
                    AGENDA ABERTA • FALE COMIGO •
                  </textPath>
                </text>
              </svg>
            </motion.a>
            <span className="pointer-events-none absolute inset-0 grid place-items-center text-2xl">🎨</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
