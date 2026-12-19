import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { gallery as photos } from '../config'
import { Photo, Reveal, SectionHeading } from './ui'

const ratios = ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[2/3]', 'aspect-[5/4]']

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const close = useCallback(() => setIndex(null), [])
  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [])

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, close, go])

  return (
    <section id="galeria" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          kicker="um pouquinho do meu trabalho"
          title="Momentos que"
          highlight="viraram arte"
          text="Cada tela nasce no meio da festa, com a energia, as cores e as pessoas daquele dia."
        />

        <div className="mt-14 columns-2 gap-4 md:columns-3 md:gap-6">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 0.08} className="mb-4 break-inside-avoid md:mb-6">
              <button
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden rounded-2xl shadow-[0_10px_30px_-15px_rgba(59,42,34,0.35)] focus:outline-none focus-visible:ring-4 focus-visible:ring-clay/40"
                aria-label={`Ampliar: ${p.alt}`}
              >
                <Photo src={p.src} alt={p.alt} className={ratios[i % ratios.length]} imgClassName="transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-espresso/50 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="m-3 grid size-10 place-items-center rounded-full bg-cream/90 text-espresso">
                    <Expand className="size-4" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={photos[index].src}
                alt={photos[index].alt}
                className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            <button onClick={close} className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-cream/15 text-cream hover:bg-cream/25" aria-label="Fechar">
              <X />
            </button>
            {[-1, 1].map((d) => (
              <button
                key={d}
                onClick={(e) => {
                  e.stopPropagation()
                  go(d)
                }}
                className={`absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/15 text-cream hover:bg-cream/25 ${d < 0 ? 'left-4' : 'right-4'}`}
                aria-label={d < 0 ? 'Anterior' : 'Próxima'}
              >
                {d < 0 ? <ChevronLeft /> : <ChevronRight />}
              </button>
            ))}
            <p className="absolute bottom-5 font-hand text-xl text-cream/80">
              {index + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
