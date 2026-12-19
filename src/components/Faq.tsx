import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Reveal, SectionHeading } from './ui'

const faqs = [
  {
    q: 'Com quanto tempo de antecedência devo reservar?',
    a: 'O ideal é de 6 a 12 meses antes, principalmente para casamentos em alta temporada. Mas vale sempre perguntar: às vezes ainda tenho a sua data livre!',
  },
  {
    q: 'O que é pintado na tela?',
    a: 'Normalmente a cena principal do evento: a primeira dança, a entrada, o “sim” ou o salão com os convidados. Definimos juntos antes do grande dia.',
  },
  {
    q: 'Quanto espaço eu preciso reservar no local?',
    a: 'Um cantinho de mais ou menos 2 × 2 metros, com boa iluminação e perto da ação. Eu levo cavalete, tintas e proteção para o piso.',
  },
  {
    q: 'Como funcionam as aquarelas dos convidados?',
    a: 'Monto uma mesinha na festa e pinto retratos rápidos em aquarela dos convidados, a partir deles ao vivo ou de uma foto no celular. Cada um leva sua arte para casa como lembrança.',
  },
  {
    q: 'A tela fica pronta no mesmo dia?',
    a: 'A maior parte sim! Depois do evento eu levo a obra ao ateliê para os acabamentos finais e a secagem, e entrego prontinha para pendurar.',
  },
  {
    q: 'Atende fora da cidade?',
    a: 'Sim. Atendo eventos em outras cidades e estados. Os custos de deslocamento são combinados no orçamento.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="duvidas" className="bg-linen py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
        <SectionHeading align="left" kicker="ficou com dúvida?" title="Perguntas" highlight="frequentes" text="Se a sua dúvida não estiver aqui, é só me chamar. Vou adorar conversar!" />
        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={i * 0.06}>
                <div className={`rounded-2xl border transition-colors ${isOpen ? 'border-sand bg-cream shadow-sm' : 'border-transparent bg-cream/60'}`}>
                  <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left" aria-expanded={isOpen}>
                    <span className="font-display text-lg font-medium">{f.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="grid size-8 shrink-0 place-items-center rounded-full bg-linen text-clay">
                      <Plus className="size-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 leading-relaxed text-cocoa">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
