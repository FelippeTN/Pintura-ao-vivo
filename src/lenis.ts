import Lenis from 'lenis'

let instance: Lenis | null = null

export function startLenis() {
  if (instance || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  instance = new Lenis({ autoRaf: true, anchors: { offset: 0 }, lerp: 0.09 })
  return () => {
    instance?.destroy()
    instance = null
  }
}

export const lenis = {
  stop: () => instance?.stop(),
  start: () => instance?.start(),
}
