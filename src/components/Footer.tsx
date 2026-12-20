import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { artist, instagramLink, whatsappLink } from '../config'
import { photo } from '../photos'
import { useState } from 'react'
import { ease, Img } from './ui'

const year = new Date().getFullYear()
const strip = ['44', '51', '38', '12', '52', '25'].map(photo)

export function Footer() {
  return (
    <footer className="bg-forest text-paper">
      <a href={instagramLink} target="_blank" rel="noreferrer" className="group/strip block">
        <div className="grid grid-cols-3 md:grid-cols-6">
          {strip.map((p, i) => (
            <motion.div
              key={p.id}
              className="img-bg group relative aspect-square overflow-hidden"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.08 }}
            >
              <Img p={p} className="transition-transform duration-[1.2s] group-hover:scale-110" />
              <span className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/30" />
            </motion.div>
          ))}
        </div>
        <p className="label border-b border-paper/10 py-5 text-center text-paper/60 transition-colors group-hover/strip:text-paper">
          Acompanhe no Instagram · @{artist.instagram}
        </p>
      </a>

      <div className="mx-auto max-w-[1500px] px-6 pt-20 pb-24 md:px-10 md:pb-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <p className="max-w-md font-serif text-4xl leading-tight font-light md:text-5xl">
            Vamos transformar o seu dia em <em>arte</em>?
          </p>
          <a href="#contato" className="label group inline-flex items-center gap-4 border border-paper/30 px-7 py-4 transition-colors hover:bg-paper hover:text-ink">
            Consultar data <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </a>
        </div>

        <div className="mt-24 overflow-hidden">
          <motion.div
            className="font-serif text-[12vw] leading-[0.9] font-light tracking-[-0.03em] whitespace-nowrap md:text-[9.5vw]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {[artist.people[0], <em key="e">& {artist.people[1]}</em>].map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[0.14em]">
                <motion.span className="block" variants={{ hidden: { y: '100%' }, show: { y: '0%' } }} transition={{ duration: 1.4, delay: i * 0.12, ease }}>
                  {l}
                </motion.span>
              </span>
            ))}
          </motion.div>
        </div>

        <div className="label mt-10 flex flex-col justify-between gap-4 border-t border-paper/15 pt-6 text-paper/50 md:flex-row">
          <span>
            © {year} {artist.names} · {artist.role}
          </span>
          <span className="flex gap-8">
            <a href={instagramLink} target="_blank" rel="noreferrer" className="hover:text-paper">
              Instagram
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="hover:text-paper">
              WhatsApp
            </a>
            <a href="#inicio" className="hover:text-paper">
              Voltar ao topo ↑
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > window.innerHeight * 0.8))
  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      initial={false}
      animate={show ? { opacity: 1, y: 0, pointerEvents: 'auto' } : { opacity: 0, y: 20, pointerEvents: 'none' }}
      transition={{ duration: 0.6, ease }}
      className="fixed right-5 bottom-5 z-40 grid size-13 place-items-center rounded-full bg-ink text-paper shadow-lg transition-colors hover:bg-bronze md:right-8 md:bottom-8"
    >
      <MessageCircle className="size-5" strokeWidth={1.5} />
    </motion.a>
  )
}
