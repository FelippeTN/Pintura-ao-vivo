import { motion, useScroll, useTransform } from 'framer-motion'
import { CalendarHeart, MessageCircleHeart, PaintbrushVertical, Frame } from 'lucide-react'
import { useRef } from 'react'
import { Reveal, SectionHeading } from './ui'

const steps = [
  {
    icon: MessageCircleHeart,
    title: 'A gente conversa',
    text: 'Você me conta sobre o evento, a data, o local e o que sonha ver na tela.',
  },
  {
    icon: CalendarHeart,
    title: 'Data reservada',
    text: 'Combinamos tamanho da tela, cena e detalhes. Sua data fica garantida na agenda.',
  },
  {
    icon: PaintbrushVertical,
    title: 'Pintura ao vivo',
    text: 'No dia, monto meu cantinho e pinto durante a festa, com os convidados acompanhando.',
  },
  {
    icon: Frame,
    title: 'Arte para sempre',
    text: 'Faço os acabamentos finais com calma e entrego a obra pronta para a parede de vocês.',
  },
]

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="como-funciona" className="relative bg-linen py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          kicker="simples e sem estresse"
          title="Como funciona"
          highlight="a experiência"
          text="Do primeiro “oi” até a obra pendurada na sala, cuido de tudo para que vocês só aproveitem."
        />

        <div ref={ref} className="relative mt-16">
          <div className="absolute top-8 right-[12%] left-[12%] hidden h-0.5 rounded bg-sand md:block">
            <motion.div style={{ width }} className="h-full rounded bg-clay" />
          </div>
          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12} className="relative text-center">
                <motion.span
                  whileHover={{ rotate: -8, scale: 1.08 }}
                  className="relative mx-auto grid size-16 place-items-center rounded-full border-4 border-linen bg-cream text-clay shadow-md"
                >
                  <s.icon className="size-6" />
                  <span className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-espresso font-hand text-lg text-cream">
                    {i + 1}
                  </span>
                </motion.span>
                <h3 className="mt-5 font-display text-xl font-medium">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-60 text-cocoa">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
