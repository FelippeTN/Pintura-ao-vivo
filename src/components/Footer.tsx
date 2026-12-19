import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { artist, whatsappLink } from '../config'
import { InstagramIcon } from './Contact'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-espresso pt-20 pb-10 text-cream">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-10 border-b border-cream/15 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-hand text-2xl text-honey">obrigada por chegar até aqui ♡</p>
            <p className="mt-2 max-w-xl font-display text-4xl leading-tight md:text-5xl">
              Vamos transformar o seu dia em <em className="text-clay">arte</em>?
            </p>
          </div>
          <a href="#contato" className="rounded-full bg-cream px-7 py-4 font-semibold text-espresso transition hover:-translate-y-0.5 hover:bg-honey">
            Quero um orçamento
          </a>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-sm text-cream/60 md:flex-row">
          <p>
            © {year} {artist.name} · {artist.brand}
          </p>
          <div className="flex gap-3">
            <a href={`https://instagram.com/${artist.instagram}`} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full bg-cream/10 hover:bg-cream/20">
              <InstagramIcon className="size-4.5" />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full bg-cream/10 hover:bg-cream/20">
              <MessageCircle className="size-4.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', bounce: 0.5 }}
      whileHover={{ scale: 1.1 }}
      className="fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-sage-deep text-cream shadow-[0_12px_30px_-8px_rgba(95,122,91,0.8)]"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-sage/40 [animation-duration:2.5s]" />
      <MessageCircle className="relative size-6" />
    </motion.a>
  )
}
