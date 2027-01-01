import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { categories, photos, type Category, type Photo } from '../photos'
import { lenis } from '../lenis'
import { ease, Img, Lines, SectionLabel } from './ui'

function useColumns() {
  const get = () => (typeof window !== 'undefined' && window.innerWidth >= 1024 ? 3 : 2)
  const [n, setN] = useState(get)
  useEffect(() => {
    const on = () => setN(get())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return n
}

/** Distribui as fotos na coluna mais baixa, mantendo a proporção original. */
function masonry(items: Photo[], cols: number) {
  const out: Photo[][] = Array.from({ length: cols }, () => [])
  const heights = Array(cols).fill(0)
  for (const p of items) {
    const c = heights.indexOf(Math.min(...heights))
    out[c].push(p)
    heights[c] += p.h / p.w
  }
  return out
}

const PAGE = 15

export function Gallery() {
  const [filter, setFilter] = useState<Category | 'todos'>('todos')
  const [open, setOpen] = useState<number | null>(null)
  const [shown, setShown] = useState(PAGE)
  const cols = useColumns()

  const list = useMemo(() => (filter === 'todos' ? photos : photos.filter((p) => p.cat === filter)), [filter])
  const columns = useMemo(() => masonry(list.slice(0, shown), cols), [list, shown, cols])

  return (
    <section id="portfolio" className="px-4 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 px-2 md:grid-cols-12 md:px-0">
          <div className="md:col-span-3">
            <SectionLabel n="04">Portfólio</SectionLabel>
          </div>
          <div className="md:col-span-9">
            <h2 className="font-serif text-[clamp(2.6rem,6vw,6rem)] leading-[0.95] font-light">
              <Lines lines={['Telas, aquarelas', <em key="e">e bastidores</em>]} />
            </h2>
            <LayoutGroup>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
                {categories.map((c) => {
                  const count = c.key === 'todos' ? photos.length : photos.filter((p) => p.cat === c.key).length
                  const active = filter === c.key
                  return (
                    <button
                      key={c.key}
                      onClick={() => {
                        setFilter(c.key)
                        setShown(PAGE)
                      }}
                      className={`relative pb-2 font-serif text-2xl transition-colors duration-300 ${active ? 'text-ink' : 'text-stone/60 hover:text-ink'}`}
                    >
                      {c.label}
                      <sup className="ml-1 font-sans text-[10px] tracking-wider">{count}</sup>
                      {active && <motion.span layoutId="filter-line" className="absolute inset-x-0 bottom-0 h-px bg-ink" transition={{ duration: 0.5, ease }} />}
                    </button>
                  )
                })}
              </div>
            </LayoutGroup>
          </div>
        </div>

        <div className="mt-16 flex gap-3 md:gap-5">
          {columns.map((col, ci) => (
            <div key={ci} className="flex flex-1 flex-col gap-3 md:gap-5">
              <AnimatePresence mode="popLayout">
                {col.map((p) => (
                  <motion.button
                    layout
                    key={p.id}
                    onClick={() => setOpen(list.indexOf(p))}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.7, ease }}
                    className="group img-bg relative block w-full overflow-hidden"
                    style={{ aspectRatio: `${p.w} / ${p.h}` }}
                    aria-label={`Ampliar: ${p.alt}`}
                  >
                    <Img p={p} className="transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]" />
                    <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/55 via-transparent to-transparent p-4 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="text-sm text-paper">{p.alt}</span>
                    </span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {shown < list.length && (
          <div className="mt-16 flex justify-center">
            <button onClick={() => setShown((n) => n + PAGE)} className="label group flex items-center gap-4 border border-ink/30 px-8 py-5 transition-colors duration-300 hover:bg-ink hover:text-paper">
              Ver mais fotos
              <span className="text-stone tabular-nums transition-colors group-hover:text-paper/60">+{list.length - shown}</span>
            </button>
          </div>
        )}
      </div>

      <Lightbox list={list} index={open} setIndex={setOpen} />
    </section>
  )
}

function Lightbox({ list, index, setIndex }: { list: Photo[]; index: number | null; setIndex: (n: number | null) => void }) {
  const [dir, setDir] = useState(0)
  const go = useCallback(
    (d: number) => {
      if (index === null) return
      setDir(d)
      setIndex((index + d + list.length) % list.length)
    },
    [index, list.length, setIndex],
  )

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    lenis.stop()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      lenis.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, go, setIndex])

  const p = index !== null ? list[index] : null

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          className="fixed inset-0 z-[70] flex flex-col bg-ink/97 text-paper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
        >
          <div className="flex items-center justify-between px-6 py-5 md:px-10">
            <span className="label tabular-nums text-paper/60">
              {String(index! + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </span>
            <button onClick={() => setIndex(null)} className="label text-paper/80 hover:text-paper">
              Fechar ✕
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 md:px-24" onClick={() => setIndex(null)}>
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.img
                key={p.id}
                src={p.lg}
                alt={p.alt}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 80 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: d * -80 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1)
                  else if (info.offset.x > 80) go(-1)
                }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[78vh] max-w-full cursor-grab object-contain active:cursor-grabbing"
              />
            </AnimatePresence>
            <button
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
              className="label absolute left-6 hidden text-paper/60 hover:text-paper md:block"
            >
              ← Anterior
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
              className="label absolute right-6 hidden text-paper/60 hover:text-paper md:block"
            >
              Próxima →
            </button>
          </div>

          <p className="px-6 py-6 text-center font-serif text-xl text-paper/80 italic md:px-10">{p.alt}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
