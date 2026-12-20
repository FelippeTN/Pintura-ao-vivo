import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { artist, instagramLink, whatsappLink } from '../config'
import { ease } from './ui'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#processo', label: 'Processo' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#contato', label: 'Contato' },
]

export function Navbar() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(v > window.innerHeight * 0.85)
    setHidden(v > window.innerHeight && v > prev && !open)
  })

  const light = !solid && !open

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid && !open ? 'bg-paper/90 backdrop-blur-md' : ''}`}
      >
        <nav className={`mx-auto flex h-20 max-w-[1500px] items-center justify-between px-6 md:px-10 ${light ? 'text-paper' : 'text-ink'}`}>
          <a href="#inicio" className="leading-none" onClick={() => setOpen(false)}>
            <span className="block font-serif text-2xl tracking-tight">{artist.short}</span>
            <span className="label mt-1 block text-[9px] opacity-70">{artist.role}</span>
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="label group relative">
                  {l.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6">
            <a
              href="#contato"
              className={`label hidden border px-5 py-3 transition-colors duration-300 sm:inline-block ${
                light ? 'border-paper/50 hover:bg-paper hover:text-ink' : 'border-ink/30 hover:bg-ink hover:text-paper'
              }`}
            >
              Consultar data
            </a>
            <button onClick={() => setOpen((o) => !o)} className="relative h-4 w-8 lg:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
              <motion.span animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="absolute top-0 left-0 h-px w-full bg-current" />
              <motion.span animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="absolute bottom-0 left-0 h-px w-full bg-current" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-paper px-6 pt-28 pb-10 lg:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.8, ease }}
          >
            <ul>
              {links.map((l, i) => (
                <li key={l.href} className="overflow-hidden border-b border-ink/10">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 font-serif text-5xl"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.25 + i * 0.06, ease }}
                  >
                    {l.label}
                    <span className="label text-stone">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="label flex gap-8 text-stone">
              <a href={instagramLink} target="_blank" rel="noreferrer">Instagram</a>
              <a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
