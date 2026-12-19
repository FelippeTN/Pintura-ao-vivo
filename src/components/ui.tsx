import { motion, type HTMLMotionProps } from 'framer-motion'
import { useState, type ReactNode } from 'react'

export const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  delay = 0,
  y = 28,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function BrushUnderline({ className = '', color = 'var(--color-honey)' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" className={className} aria-hidden>
      <motion.path
        d="M4 16 C 60 6, 120 20, 180 11 S 270 8, 296 13"
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: 0.3, ease: 'easeInOut' }}
      />
    </svg>
  )
}

export function SectionHeading({
  kicker,
  title,
  highlight,
  text,
  align = 'center',
}: {
  kicker: string
  title: string
  highlight?: string
  text?: string
  align?: 'center' | 'left'
}) {
  const center = align === 'center'
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
      <p className="font-hand text-2xl text-clay">{kicker}</p>
      <h2 className="mt-1 font-display text-4xl leading-[1.1] font-medium tracking-tight text-balance text-espresso md:text-5xl">
        {title}{' '}
        {highlight && (
          <span className="relative inline-block whitespace-nowrap italic">
            {highlight}
            <BrushUnderline className="absolute -bottom-1 left-0 -z-10 h-4 w-full" />
          </span>
        )}
      </h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-pretty text-cocoa">{text}</p>}
    </Reveal>
  )
}

/** Imagem com fundo "aquarela" enquanto carrega ou se o arquivo não existir. */
export function Photo({ src, alt, className = '', imgClassName = '' }: { src: string; alt: string; className?: string; imgClassName?: string }) {
  const [state, setState] = useState<'loading' | 'ok' | 'error'>('loading')
  return (
    <div className={`photo-fallback relative overflow-hidden ${className}`}>
      {state !== 'error' && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-700 ${state === 'ok' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  )
}
