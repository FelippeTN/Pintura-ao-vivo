import { AnimatePresence, motion } from 'framer-motion'
import { useState, type FormEvent, type ReactNode } from 'react'
import { artist, instagramLink, whatsappLink } from '../config'
import { photo } from '../photos'
import { ease, FadeUp, Lines, RevealImage, SectionLabel } from './ui'

const eventTypes = ['Casamento', 'Noivado', 'Bodas', '15 anos', 'Corporativo', 'Outro']
const servicesOpt = ['Tela ao vivo', 'Aquarelas', 'Os dois']

const field =
  'w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-lg text-ink placeholder:text-stone/50 transition-colors focus:border-ink focus:ring-0 focus:outline-none'

function Choice({ options, value, onChange, id }: { options: string[]; value: string; onChange: (v: string) => void; id: string }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {options.map((o) => (
        <button type="button" key={o} onClick={() => onChange(o)} className={`relative pb-1 transition-colors ${value === o ? 'text-ink' : 'text-stone/70 hover:text-ink'}`} aria-pressed={value === o}>
          {o}
          {value === o && <motion.span layoutId={id} className="absolute inset-x-0 bottom-0 h-px bg-ink" transition={{ duration: 0.4, ease }} />}
        </button>
      ))}
    </div>
  )
}

function Field({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="label text-stone">{label}</span>
      {children}
    </label>
  )
}

export function Contact() {
  const [type, setType] = useState('Casamento')
  const [service, setService] = useState('Tela ao vivo')
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const date = String(d.get('date') || '')
    const lines = [
      `Olá, Janine e Marcela! Meu nome é ${d.get('name')} e gostaria de um orçamento.`,
      '',
      `Evento: ${type}`,
      `Serviço: ${service}`,
      date && `Data: ${date.split('-').reverse().join('/')}`,
      d.get('city') && `Local: ${d.get('city')}`,
      d.get('message') && `\n${d.get('message')}`,
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section id="contato" className="bg-paper">
      <div className="grid md:grid-cols-2">
        <div className="relative h-[60vh] md:sticky md:top-0 md:h-screen">
          <RevealImage p={photo('24')} size="lg" className="h-full" parallax={0} position="50% 0%" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 pt-32 text-paper md:p-10">
            <p className="font-serif text-3xl leading-tight font-light italic md:text-4xl">“Que o seu dia vire arte.”</p>
          </div>
        </div>

        <div className="px-6 py-24 md:px-14 md:py-32 lg:px-20">
          <SectionLabel n="06">Contato</SectionLabel>
          <h2 className="mt-8 font-serif text-[clamp(2.6rem,5vw,5rem)] leading-[0.95] font-light">
            <Lines lines={['Vamos conversar', <em key="e">sobre o seu evento</em>]} />
          </h2>
          <FadeUp delay={0.2}>
            <p className="mt-6 max-w-md leading-relaxed text-stone">
              Conte um pouco sobre a data, o local e o que você imagina. Respondemos com disponibilidade e orçamento.{' '}
              <strong className="font-medium text-ink">Investimento a partir de {artist.minPrice}.</strong>
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <form onSubmit={onSubmit} className="mt-14 space-y-10">
              <div>
                <span className="label text-stone">Tipo de evento</span>
                <div className="mt-4 text-lg">
                  <Choice id="ev" options={eventTypes} value={type} onChange={setType} />
                </div>
              </div>
              <div>
                <span className="label text-stone">Serviço</span>
                <div className="mt-4 text-lg">
                  <Choice id="sv" options={servicesOpt} value={service} onChange={setService} />
                </div>
              </div>
              <div className="grid gap-10 sm:grid-cols-2">
                <Field label="Nome">
                  <input name="name" required placeholder="Seu nome" className={field} />
                </Field>
                <Field label="Data do evento">
                  <input name="date" type="date" className={field} />
                </Field>
                <Field label="Local / cidade" className="sm:col-span-2">
                  <input name="city" placeholder="Onde vai ser a festa?" className={field} />
                </Field>
                <Field label="Mensagem" className="sm:col-span-2">
                  <textarea name="message" rows={3} placeholder="Estilo da festa, cena que gostaria na tela, dúvidas..." className={`${field} resize-none`} />
                </Field>
              </div>

              <button type="submit" className="group flex w-full items-center justify-between bg-ink px-8 py-6 text-paper transition-colors duration-500 hover:bg-bronze">
                <span className="label">Enviar pelo WhatsApp</span>
                <span className="text-xl transition-transform duration-500 group-hover:translate-x-2">→</span>
              </button>
              <AnimatePresence>
                {sent && (
                  <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-serif text-xl text-stone italic">
                    Obrigada! Sua mensagem foi preparada no WhatsApp.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </FadeUp>

          <FadeUp delay={0.1}>
            <dl className="mt-20 border-t border-ink/15">
              {[
                ['WhatsApp', artist.whatsappDisplay, whatsappLink()],
                ['Instagram', `@${artist.instagram}`, instagramLink],
                ['E-mail', artist.email, `mailto:${artist.email}`],
              ]
                .filter(([, v]) => v)
                .map(([k, v, href]) => (
                <a key={k} href={href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-6 border-b border-ink/15 py-5">
                  <dt className="label text-stone">{k}</dt>
                  <dd className="flex items-center gap-3 wrap-anywhere transition-colors group-hover:text-bronze">
                    {v} <span className="transition-transform duration-500 group-hover:translate-x-1">↗</span>
                  </dd>
                </a>
              ))}
            </dl>
            <p className="label mt-6 text-stone">{artist.city}</p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
