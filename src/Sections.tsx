import { useEffect, useRef, useState } from 'react'
import { asset, education, experience, languages, profile, skills } from './data'
import { FLAT, useProgress } from './scroll'

export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const two = (n: number) => String(n).padStart(2, '0')

export function Path() {
  const line = useProgress<HTMLOListElement>('enter')
  const [dvm, msc, cs] = education
  const [teach, vet, bea] = experience
  const steps = [
    { tag: 'Foundations', big: 'DVM', title: dvm.title, org: dvm.school, text: dvm.note, note: 'animals first' },
    { tag: 'Specialisation', big: 'MSc', title: msc.title, org: msc.school, text: msc.note, note: 'pathology' },
    { tag: 'Clinic', big: 'Vet', title: vet.role, org: vet.org, text: vet.points[0], note: 'hands-on care' },
    { tag: 'Second field', big: 'CS', title: cs.title, org: cs.school, text: 'Third year.', note: 'learning to build' },
    { tag: 'Internship', big: bea.when, title: bea.role, org: bea.org, text: bea.points[0], note: 'inside a bank' },
    { tag: 'Today', big: '2026', title: teach.role, org: teach.org, text: teach.points[0], note: 'teaching' },
  ]
  return (
    <section className="path">
      <h2 className="head reveal">Two fields,<br />one direction.</h2>
      <ol className="timeline" ref={line}>
        {steps.map((x, i) => (
          <li key={x.title} className="reveal">
            <div><p className="label">{two(i + 1)} · {x.tag}</p><strong>{x.big}</strong></div>
            <div><h3>{x.title}</h3><p className="label">{x.org}</p><p>{x.text}</p></div>
            <em>{x.note}</em>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function About() {
  const ref = useProgress<HTMLElement>('enter')
  return (
    <section id="about" className="about" ref={ref}>
      <img src={asset('portrait.webp')} alt="" />
      <div>
        <h2>about<br />me<i>.</i></h2>
        {profile.intro.map((t) => <p key={t} className="reveal">{t}</p>)}
      </div>
    </section>
  )
}

export function Wheel() {
  const [on, setOn] = useState(0)
  const canvas = useRef<HTMLCanvasElement>(null)
  const ring = useRef<ReturnType<typeof import('./ring').createRing> | null>(null)
  const progress = useRef(0)
  const ref = useProgress<HTMLElement>('pin', (p) => {
    progress.current = p
    if (!window.matchMedia(FLAT).matches) setOn(Math.min(skills.length - 1, Math.floor(p * skills.length)))
    ring.current?.render(p)
  })
  useEffect(() => {
    let dead = false
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      import('./ring').then(({ createRing }) => {
        if (dead || !canvas.current) return
        ring.current = createRing(canvas.current, skills.length)
        ring.current.render(progress.current)
      }).catch(() => canvas.current?.remove())
    }, { rootMargin: '100%' })
    if (ref.current) io.observe(ref.current)
    return () => { dead = true; io.disconnect(); ring.current?.dispose(); ring.current = null }
  }, [ref])
  const go = (i: number) => {
    setOn(i)
    const el = ref.current
    if (!el) return
    if (window.matchMedia(FLAT).matches) { ring.current?.render((i + 0.5) / skills.length); return }
    const room = el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + room * ((i + 0.5) / skills.length) })
  }
  const g = skills[on]
  return (
    <section className="pinned wheelsec" ref={ref}>
      <div className="pin">
        <h2 className="head">Three fields,<br />nothing assumed.</h2>
        <div className="wheelbox">
          <canvas ref={canvas} aria-hidden="true" />
          <div className="fields" key={on}>
            <p className="label">Field {two(on + 1)} / {two(skills.length)}</p>
            <h3>{g.group}</h3>
            <ul>{g.items.slice(0, 5).map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
        <div className="dots">
          {skills.map((s, i) => <button key={s.group} className={i === on ? 'on' : ''} aria-pressed={i === on} onClick={() => go(i)}>{two(i + 1)} {s.group}</button>)}
        </div>
      </div>
    </section>
  )
}

const TICKETS = [
  { code: 'BAC', name: 'Scientific Baccalaureate', from: 'School', to: 'University', where: 'Algeria', status: 'Passed' },
  { code: 'DVM', name: 'Veterinary Medicine', from: 'Blida 1', to: 'Clinic', where: 'Algeria', status: 'Earned' },
  { code: 'MSc', name: 'Pathology focus', from: 'DVM', to: 'Research', where: 'Blida 1', status: 'Earned' },
  { code: 'SEC', name: 'Cybersecurity Diploma', from: 'Code', to: 'Security', where: 'Technoformat', status: '2026' },
  { code: 'CS', name: 'Licence in Computer Science', from: 'Year 3', to: 'Degree', where: 'Bouira', status: 'On board' },
]

export function Certificates() {
  const [top, setTop] = useState(1)
  const ref = useProgress<HTMLElement>('enter')
  const show = (i: number) => setTop((i + TICKETS.length) % TICKETS.length)
  return (
    <section className="certs" ref={ref}>
      <div className="certhead reveal">
        <h2 className="head">Four earned.<br />One on the way.</h2>
        <p className="label">4 / 5 complete</p>
      </div>
      <div className="certbody">
        <div className="certside">
          <p>Veterinary medicine first, then computing and security.</p>
          <div className="pager">
            <button aria-label="Previous ticket" onClick={() => show(top - 1)}>←</button>
            Ticket {two(top + 1)} / {two(TICKETS.length)}
            <button aria-label="Next ticket" onClick={() => show(top + 1)}>→</button>
          </div>
        </div>
        <div className="fan">
          {TICKETS.map((c, i) => {
            const d = i - top
            return (
              <button key={c.code} className={'ticket' + (d === 0 ? ' on' : '')} style={{ '--i': d, zIndex: 10 - Math.abs(d) } as React.CSSProperties} onClick={() => setTop(i)}>
                <span className="row2"><span>Ibtessam</span><span>Seat {two(i + 1)}</span></span>
                <span className="route"><span><small>From</small>{c.from}</span>→<span><small>To</small>{c.to}</span></span>
                <strong>{c.code}</strong>
                <b>{c.name}</b>
                <span className="row2"><span><small>At</small>{c.where}</span><span><small>Status</small>{c.status}</span></span>
                <span className="code" />
                {d === 0 && <span className="stamp" key={top}>{c.status === 'On board' ? 'Boarding' : 'Verified'}</span>}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const PROOF: Record<string, string> = {
  'Clinical examination & animal care': 'private practice', 'Vaccination & disease prevention': 'private practice', 'Postoperative care': 'private practice',
  'Cell Biology': 'taught at Bouira', 'Animal Biology': 'taught at Bouira', 'Teaching & training': 'vacataire, 2026',
  Python: 'CyberShield AI', 'Web development (React, TypeScript)': 'LAMSA', TryHackMe: 'hands-on practice', 'Hack The Box': 'hands-on practice',
  'Cybersecurity fundamentals': 'Technoformat diploma', Java: 'SoloLearn',
}

export function Toolkit() {
  return (
    <section className="toolkit">
      <h2 className="head center reveal">The toolkit, with proof.</h2>
      <div className="bento">
        <div className="reveal"><p className="label">Currently</p><h3>{experience[0].role}</h3><p>Computer Science student</p><em>based in {profile.location}</em></div>
        <div className="reveal"><p className="label">Languages</p><strong>{languages.length}</strong></div>
        <div className="reveal">{languages.map((l) => <p key={l.name} className="lang"><span className="label">{l.name}</span><em>{l.level.toLowerCase()}</em></p>)}</div>
        {skills.map((g, i) => (
          <div key={g.group} className="reveal">
            <p className="label">{two(i + 1)} · {g.group}</p>
            <ul>{g.items.map((x) => <li key={x}>{x}{PROOF[x] && <small>→ {PROOF[x]}</small>}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}
