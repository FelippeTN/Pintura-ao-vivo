import { motion } from 'framer-motion'
import { Brush, Gift, Users } from 'lucide-react'
import { artist, img } from '../config'
import { Photo, Reveal, SectionHeading } from './ui'

const marquee = ['casamentos', 'noivados', 'bodas', '15 anos', 'batizados', 'chás', 'eventos corporativos', 'aniversários']

const reasons = [
  { icon: Brush, title: 'Arte que acontece', text: 'Os convidados acompanham cada pincelada. Vira atração e assunto da festa.' },
  { icon: Users, title: 'Seus detalhes, eternizados', text: 'O vestido, a decoração, as pessoas que vocês amam: tudo pode entrar na tela.' },
  { icon: Gift, title: 'Uma herança de família', text: 'Foto fica no celular. Uma pintura fica na parede, e atravessa gerações.' },
]

export function Marquee() {
  return (
    <div className="relative -rotate-1 overflow-hidden border-y border-sand bg-espresso py-4 text-cream">
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {[...marquee, ...marquee].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl italic">
            {t} <span className="text-honey not-italic">✺</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export function About() {
  return (
    <section id="sobre" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 md:grid-cols-2 md:px-8">
        <Reveal className="relative order-2 md:order-1">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-4 rotate-3 rounded-[2.5rem] bg-sand/60" />
            <Photo src={img.about.src} alt={img.about.alt} className="relative aspect-[4/5] rounded-[2rem] shadow-xl" />
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="absolute -bottom-6 -left-4 rounded-2xl bg-cream px-5 py-3 shadow-lg md:-left-10"
            >
              <p className="font-hand text-2xl leading-tight text-clay-deep">
                “cada casal tem
                <br /> as suas cores”
              </p>
            </motion.div>
          </div>
        </Reveal>

        <div className="order-1 md:order-2">
          <SectionHeading
            align="left"
            kicker="prazer, eu sou a artista"
            title="Pinto histórias de amor"
            highlight="em tempo real"
            text={`Sou ${artist.name}. Levo meu cavalete, minhas tintas e muito carinho para o seu evento, e transformo um momento que dura segundos numa memória que vocês podem tocar. Cada tela é única, feita com calma, cor e afeto, enquanto a festa acontece ao redor.`}
          />
          <div className="mt-10 grid gap-5">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={0.1 * i} className="flex gap-4 rounded-2xl p-3 transition-colors hover:bg-linen/70">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-linen text-clay">
                  <r.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium">{r.title}</h3>
                  <p className="mt-1 text-cocoa">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
