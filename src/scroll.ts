import { useEffect, useRef } from 'react'

// Short screens and reduced motion get a static layout (same query as in styles.css).
export const FLAT = '(prefers-reduced-motion: reduce), (max-height: 540px)'

/** Writes scroll progress (0..1) to --p. "pin": across a sticky section; "enter": as it scrolls into view. */
export function useProgress<T extends HTMLElement>(mode: 'pin' | 'enter', onChange?: (p: number) => void) {
  const ref = useRef<T>(null)
  const cb = useRef(onChange)
  cb.current = onChange
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    let last = ''
    const run = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const flat = window.matchMedia(FLAT).matches
      const raw = mode === 'pin'
        ? -r.top / Math.max(1, r.height - (el.querySelector<HTMLElement>('.pin')?.offsetHeight ?? window.innerHeight))
        : (window.innerHeight - r.top) / (window.innerHeight * 0.75)
      const p = flat ? 1 : Math.min(1, Math.max(0, raw))
      const key = `${p.toFixed(4)} ${window.innerWidth} ${window.innerHeight}`
      if (key === last) return
      last = key
      el.style.setProperty('--p', p.toFixed(4))
      cb.current?.(p)
    }
    const ask = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask) }
  }, [mode])
  return ref
}
