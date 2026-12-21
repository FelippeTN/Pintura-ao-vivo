import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, type ReactNode } from 'react'
import type { Photo } from '../photos'

export const ease = [0.76, 0, 0.24, 1] as const
export const easeOut = [0.22, 1, 0.36, 1] as const

/** Imagem que aparece suavemente quando carrega. */
export function Img({
  p,
  size = 'sm',
  className = '',
  eager = false,
  position,
}: {
  p: Photo
  size?: 'sm' | 'lg'
  className?: string
  eager?: boolean
  /** Enquadramento (object-position), ex.: '50% 0%' para manter o topo. */
  position?: string
}) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      src={size === 'sm' ? p.sm : p.lg}
      alt={p.alt}
      width={p.w}
      height={p.h}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      style={position ? { objectPosition: position } : undefined}
      className={`h-full w-full object-cover transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}

/** Foto que se revela como uma cortina ao entrar na tela, com leve parallax. */
export function RevealImage({
  p,
  size = 'sm',
  className = '',
  parallax = 40,
  from = 'bottom',
  position,
}: {
  p: Photo
  size?: 'sm' | 'lg'
  className?: string
  parallax?: number
  from?: 'bottom' | 'left' | 'right'
  /** Enquadramento (object-position) da foto. */
  position?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-parallax, parallax])
  const hidden = { bottom: 'inset(100% 0% 0% 0%)', left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)' }[from]
  // O gatilho fica num contêiner sem recorte: com clip-path inset(100%) a área visível
  // seria zero e a revelação podia nunca disparar (ex.: ao pular direto para a seção).
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-10% 0px' }}
    >
      <motion.div
        className="img-bg absolute inset-0 overflow-hidden"
        variants={{ hidden: { clipPath: hidden }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 1.3, ease }}
      >
        <motion.div
          // sem parallax, a foto não precisa de sobra acima e abaixo (que cortaria o topo)
          className={`absolute inset-x-0 ${parallax ? '-inset-y-[60px]' : 'inset-y-0'}`}
          style={{ y }}
          variants={{ hidden: { scale: 1.25 }, show: { scale: 1 } }}
          transition={{ duration: 1.8, ease: easeOut }}
        >
          <Img p={p} size={size} position={position} />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/** Texto que sobe de dentro de uma máscara, linha por linha. */
export function Lines({ lines, className = '', delay = 0, inView = true }: { lines: ReactNode[]; className?: string; delay?: number; inView?: boolean }) {
  // O gatilho fica no contêiner: o texto escondido na máscara nunca "entra" na tela sozinho.
  return (
    <motion.span
      className={`block ${className}`}
      initial="hidden"
      {...(inView ? { whileInView: 'show', viewport: { once: true, margin: '-40px' } } : { animate: 'show' })}
    >
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            variants={{ hidden: { y: '110%' }, show: { y: '0%' } }}
            transition={{ duration: 1.1, delay: delay + i * 0.09, ease }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

export function FadeUp({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

export function SectionLabel({ n, children, light = false }: { n: string; children: ReactNode; light?: boolean }) {
  return (
    <FadeUp className={`label flex items-center gap-4 ${light ? 'text-paper/60' : 'text-stone'}`}>
      <span>({n})</span>
      <motion.span
        className={`h-px w-12 origin-left ${light ? 'bg-paper/40' : 'bg-ink/30'}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2, ease }}
      />
      <span>{children}</span>
    </FadeUp>
  )
}
