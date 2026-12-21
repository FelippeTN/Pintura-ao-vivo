import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { artist } from '../config'
import { hiRes, isHiRes, photo } from '../photos'
import { FadeUp, Img, RevealImage, SectionLabel } from './ui'

const statement =
  'Enquanto vocês dizem sim, dançam e se emocionam, uma tela em branco ganha cor no meio da festa. Cada pincelada guarda a luz, as flores e as pessoas daquele dia.'

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  )
}

export function Intro() {
  const textRef = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: textRef, offset: ['start 85%', 'end 45%'] })
  const words = statement.split(' ')

  const collageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: cp } = useScroll({ target: collageRef, offset: ['start end', 'end start'] })
  const ySlow = useTransform(cp, [0, 1], [80, -80])
  const yFast = useTransform(cp, [0, 1], [160, -160])

  return (
    <section id="sobre" className="relative px-6 pt-28 pb-24 md:px-10 md:pt-40 md:pb-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <SectionLabel n="01">Sobre</SectionLabel>
          </div>
          <p ref={textRef} className="font-serif text-[clamp(1.9rem,3.6vw,3.6rem)] leading-[1.12] font-light md:col-span-9">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>
        </div>

        <div ref={collageRef} className="mt-24 grid grid-cols-12 gap-4 md:mt-36 md:gap-8">
          <div className="col-span-7 md:col-span-5 md:col-start-1">
            <RevealImage p={photo('02')} className="aspect-[3/4]" />
            <p className="label mt-4 text-stone">Primeiras pinceladas</p>
          </div>
          <motion.div style={{ y: yFast }} className="col-span-5 mt-24 md:col-span-3 md:mt-48">
            <div className="img-bg aspect-[3/4] overflow-hidden">
              <Img p={photo('01')} />
            </div>
          </motion.div>
          <div className="col-span-12 flex flex-col justify-between gap-10 md:col-span-4">
            <motion.div style={{ y: ySlow }} className="img-bg ml-auto aspect-[4/5] w-3/4 overflow-hidden md:w-full">
              <Img p={photo('36')} />
            </motion.div>
            <FadeUp className="max-w-sm">
              <p className="leading-relaxed text-stone">
                Somos {artist.people.join(' e ')}. Levamos cavalete, tintas e pincéis para o seu evento e pintamos ao vivo a cena que vocês escolherem: o altar,
                a primeira dança, o salão cheio. Os convidados acompanham a tela nascer, e vocês levam para casa uma memória que se pode
                tocar.
              </p>
              <a href="#portfolio" className="label group mt-8 inline-flex items-center gap-3">
                Ver portfólio
                <span className="h-px w-10 bg-ink transition-all duration-500 group-hover:w-16" />
              </a>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Foto em largura total com parallax. */
export function FullBleed({ id, caption, height = 'h-[75vh] md:h-[110vh]' }: { id: string; caption?: string; height?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1.05, 1.15])
  const p = photo(id)
  return (
    <div ref={ref} className={`img-bg relative overflow-hidden ${height}`}>
      <motion.div style={{ y, scale }} className="absolute -inset-y-[12%] inset-x-0">
        {isHiRes(id) ? (
          <img {...hiRes(id)} sizes="100vw" alt={p.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        ) : (
          <Img p={p} size="lg" />
        )}
      </motion.div>
      {caption && (
        <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/50 to-transparent px-6 pt-24 pb-6 text-paper md:px-10">
          <span className="label">{caption}</span>
          <span className="label hidden opacity-70 md:inline">{p.alt}</span>
        </div>
      )}
    </div>
  )
}
