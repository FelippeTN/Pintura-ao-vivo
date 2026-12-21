import { useLayoutEffect, useState } from 'react'

const query = '(min-width: 768px)'

/** true em telas de computador/tablet deitado. */
export function useIsDesktop() {
  const [d, setD] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useLayoutEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setD(m.matches)
    on()
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return d
}
