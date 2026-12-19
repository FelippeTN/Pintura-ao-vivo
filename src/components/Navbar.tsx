import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, Palette, X } from 'lucide-react'
import { useState } from 'react'
import { artist } from '../config'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#duvidas', label: 'Dúvidas' },
]

export function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24))

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream/80 shadow-[0_8px_30px_-12px_rgba(59,42,34,0.18)] backdrop-blur-md' : ''
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#inicio" className="group flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-full bg-clay text-cream transition-transform duration-500 group-hover:rotate-[20deg]">
            <Palette className="size-4.5" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">{artist.brand}</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="group relative text-[15px] text-cocoa transition-colors hover:text-espresso">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded bg-clay transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          className="hidden rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-clay-deep md:inline-block"
        >
          Reservar data
        </a>

        <button onClick={() => setOpen((o) => !o)} className="grid size-10 place-items-center rounded-full md:hidden" aria-label="Abrir menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-cream/95 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 pb-6">
              {[...links, { href: '#contato', label: 'Reservar data' }].map((l) => (
                <li key={l.href}>
                  <a onClick={() => setOpen(false)} href={l.href} className="block rounded-xl px-3 py-3 font-display text-xl hover:bg-linen">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
