import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { artist, whatsappLink } from '../config'
import { Reveal, SectionHeading } from './ui'

const eventTypes = ['Casamento', 'Noivado', 'Bodas', '15 anos', 'Batizado / chá', 'Corporativo', 'Outro']

export function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

const field =
  'w-full rounded-xl border border-sand bg-cream px-4 py-3 text-espresso placeholder:text-cocoa/50 transition focus:border-clay focus:ring-4 focus:ring-clay/15 focus:outline-none'

export function Contact() {
  const [type, setType] = useState('Casamento')
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const date = String(d.get('date') || '')
    const lines = [
      `Olá! Meu nome é ${d.get('name')} e quero um orçamento de pintura ao vivo 🎨`,
      '',
      `• Evento: ${type}`,
      date && `• Data: ${date.split('-').reverse().join('/')}`,
      d.get('city') && `• Local/cidade: ${d.get('city')}`,
      d.get('guests') && `• Convidados: ${d.get('guests')}`,
      d.get('message') && `\n${d.get('message')}`,
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section id="contato" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className="absolute top-20 -right-40 size-[480px] rounded-full bg-clay/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
        <div>
          <SectionHeading
            align="left"
            kicker="vamos criar juntos?"
            title="Reserve a sua"
            highlight="data"
            text="Me conte um pouquinho sobre o seu evento. Respondo com carinho, disponibilidade e orçamento."
          />
          <Reveal delay={0.2} className="mt-10 flex flex-col gap-3">
            <ContactLink href={whatsappLink()} icon={<MessageCircle className="size-5" />} label="WhatsApp" value="Resposta mais rápida" />
            <ContactLink href={`https://instagram.com/${artist.instagram}`} icon={<InstagramIcon className="size-5" />} label="Instagram" value={`@${artist.instagram}`} />
            <ContactLink href={`mailto:${artist.email}`} icon={<Mail className="size-5" />} label="E-mail" value={artist.email} />
            <p className="mt-2 flex items-center gap-2 px-2 text-sm text-cocoa">
              <MapPin className="size-4 text-clay" /> {artist.city}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="relative rounded-[2rem] bg-linen p-6 shadow-[0_30px_60px_-30px_rgba(59,42,34,0.35)] md:p-9">
            <span className="absolute -top-4 right-8 rotate-3 rounded-full bg-honey px-4 py-1 font-hand text-xl text-espresso shadow">orçamento sem compromisso</span>

            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-cocoa">Tipo de evento</legend>
              <div className="flex flex-wrap gap-2">
                {eventTypes.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setType(t)}
                    className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${type === t ? 'text-cream' : 'bg-cream text-cocoa hover:text-espresso'}`}
                    aria-pressed={type === t}
                  >
                    {type === t && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-clay" transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }} />}
                    <span className="relative">{t}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Label text="Seu nome">
                <input name="name" required placeholder="Como posso te chamar?" className={field} />
              </Label>
              <Label text="Data do evento">
                <input name="date" type="date" className={field} />
              </Label>
              <Label text="Local / cidade">
                <input name="city" placeholder="Ex.: Fazenda Santa Luz, Campinas" className={field} />
              </Label>
              <Label text="Nº de convidados">
                <input name="guests" inputMode="numeric" placeholder="Aproximado" className={field} />
              </Label>
              <Label text="Conte um pouco do seu sonho" className="sm:col-span-2">
                <textarea name="message" rows={4} placeholder="Estilo da festa, cena que gostaria na tela, dúvidas..." className={`${field} resize-none`} />
              </Label>
            </div>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-6 py-4 font-semibold text-cream transition-colors hover:bg-clay-deep"
            >
              <Send className="size-4" /> Enviar pelo WhatsApp
            </motion.button>

            <AnimatePresence>
              {sent && (
                <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 text-center font-hand text-xl text-sage-deep">
                  Obrigada! Sua mensagem foi preparada no WhatsApp ♡
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Label({ text, children, className = '' }: { text: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="text-sm font-semibold text-cocoa">{text}</span>
      {children}
    </label>
  )
}

function ContactLink({ href, icon, label, value }: { href: string; icon: React.ReactNode; label: string; value: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-4 rounded-2xl border border-sand/70 bg-cream p-4 transition hover:-translate-y-0.5 hover:border-clay/40 hover:shadow-md"
    >
      <span className="grid size-12 place-items-center rounded-xl bg-linen text-clay transition-colors group-hover:bg-clay group-hover:text-cream">{icon}</span>
      <span>
        <span className="block font-display text-lg font-medium">{label}</span>
        <span className="text-sm text-cocoa">{value}</span>
      </span>
    </a>
  )
}
