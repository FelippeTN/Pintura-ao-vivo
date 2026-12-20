import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { photo } from '../photos'
import { ease, FadeUp, Lines, RevealImage, SectionLabel } from './ui'

const faqs = [
  {
    q: 'Com quanto tempo de antecedência devo reservar?',
    a: 'O ideal é de 6 a 12 meses antes, principalmente para casamentos em alta temporada. Mas vale sempre perguntar: às vezes a sua data ainda está livre.',
  },
  {
    q: 'O que é pintado na tela?',
    a: 'Normalmente a cena principal do evento: a cerimônia, a entrada, o beijo ou a primeira dança. Definimos juntos antes do grande dia.',
  },
  {
    q: 'Como funcionam as aquarelas dos convidados?',
    a: 'Montamos uma mesa na festa e pintamos retratos em aquarela dos convidados, ao vivo ou a partir de uma foto no celular. Cada um leva sua arte para casa.',
  },
  {
    q: 'Quanto espaço preciso reservar no local?',
    a: 'Um canto de mais ou menos 2 × 2 metros, com boa iluminação e perto da ação. Levamos cavalete, tintas e proteção para o piso.',
  },
  {
    q: 'A tela fica pronta no mesmo dia?',
    a: 'A maior parte sim. Depois do evento a obra vai para o ateliê para os acabamentos finais e a secagem, e é entregue pronta para pendurar.',
  },
  {
    q: 'Vocês atendem fora da cidade?',
    a: 'Sim. Atendemos eventos em outras cidades e estados. Os custos de deslocamento são combinados no orçamento.',
  },
]

export function Quote() {
  return (
    <section className="bg-bone px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1500px] items-center gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <RevealImage p={photo('15')} className="aspect-[4/3]" />
          <div className="mt-4 grid grid-cols-2 gap-4">
            <RevealImage p={photo('10')} className="aspect-[3/4]" parallax={20} />
            <RevealImage p={photo('16')} className="aspect-[3/4]" parallax={30} />
          </div>
        </div>
        <blockquote className="md:col-span-6 md:col-start-7">
          <p className="font-serif text-[clamp(2.2rem,4.4vw,4.4rem)] leading-[1.02] font-light">
            <Lines lines={['“Uma foto você', 'guarda no celular.', <em key="e">Uma pintura, na</em>, <em key="f">parede de casa.”</em>]} />
          </p>
          <FadeUp delay={0.3}>
            <p className="mt-10 max-w-md leading-relaxed text-stone">
              A reação de quem vê a própria história em tela é o que nos move. Uma peça feita à mão, que atravessa gerações e conta, do jeito mais
              afetivo, como foi aquele dia.
            </p>
          </FadeUp>
        </blockquote>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="duvidas" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel n="05">Dúvidas</SectionLabel>
          <h2 className="mt-8 font-serif text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.95] font-light">
            <Lines lines={['Perguntas', <em key="e">frequentes</em>]} />
          </h2>
        </div>
        <div className="border-t border-ink/15 md:col-span-7 md:col-start-6">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <FadeUp key={f.q} delay={i * 0.05} className="border-b border-ink/15">
                <button onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-baseline gap-6 py-7 text-left" aria-expanded={isOpen}>
                  <span className="label w-6 shrink-0 text-stone">0{i + 1}</span>
                  <span className="flex-1 font-serif text-2xl leading-snug transition-colors group-hover:text-bronze md:text-[1.7rem]">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.4, ease }} className="text-2xl font-light">
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                      <p className="max-w-xl pb-8 pl-12 leading-relaxed text-stone">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
