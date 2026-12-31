import { useEffect, useRef } from 'react'
import { asset, experience, languages, profile, projects } from './data'
import { useProgress } from './scroll'

const NAME = 'IBTESSAM'
const NUMS = [
  { n: projects.length, t: 'projects built' },
  { n: experience.length, t: 'professional experiences' },
  { n: languages.length, t: 'working languages' },
  { n: 256, t: 'coding challenges in Programmingo' },
]
const clamp = (v: number) => Math.min(1, Math.max(0, v))

/** Scroll scene: the photo leaves, the name darkens and centres, its letters fall and become numbers. */
export default function Hero() {
  const nums = useRef<HTMLDivElement>(null)
  const name = useRef<HTMLHeadingElement>(null)
  const scene = useProgress<HTMLDivElement>('pin', (p) => {
    const k = clamp((p - 0.5) / 0.3)
    nums.current?.querySelectorAll('strong').forEach((el, i) => { el.textContent = String(Math.round(NUMS[i].n * k)) })
  })

  useEffect(() => {
    const fit = () => {
      const h = name.current
      if (!h) return
      h.style.fontSize = '100px'
      const w = Array.from(h.children).reduce((s, c) => s + (c as HTMLElement).offsetWidth, 0)
      h.style.fontSize = `${(100 * h.clientWidth * 0.99) / w}px`
    }
    fit()
    document.fonts.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  return (
    <div className="scene" ref={scene}>
      <header className="hero pin" id="top">
        <p className="corner tl">Curious mind<br />Caring craft</p>
        <div className="top">
          <span>ibtVerse</span>
          <nav>
            <a href="#work">Work</a><i>/</i><a href="#about">About</a><i>/</i><a href="#contact">Contact</a>
          </nav>
        </div>
        <p className="corner tr">Selected work<br />2026 — 2027</p>
        <h1 ref={name} aria-label={profile.name}>
          {NAME.split('').map((c, i) => <span key={i} aria-hidden="true" style={{ '--i': i } as React.CSSProperties}>{c}</span>)}
        </h1>
        <img className="portrait" src={asset('portrait.webp')} alt={profile.name} />
        <div className="role">
          <h2>Veterinary<br />Doctor.</h2>
          <p>Computer Science student · Cybersecurity.<br /> Teaching at the University of Bouira.</p>
        </div>
        <a className="btn cv" href={asset(profile.cv)} download>Download CV</a>
        <div className="proof">
          <h2 className="head">Less talk.<br />More proof.</h2>
          <div className="nums" ref={nums}>
            {NUMS.map((x, i) => (
              <div key={x.t} style={{ '--i': i } as React.CSSProperties}><strong>{x.n}</strong><p className="label">{x.t}</p></div>
            ))}
          </div>
        </div>
      </header>
    </div>
  )
}
