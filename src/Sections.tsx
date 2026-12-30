import { useEffect, useRef, useState } from 'react'
import { asset, education, experience, languages, profile, projects, skills } from './data'
import type { Project } from './data'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null)
  const [n, setN] = useState(still() ? to : 0)
  useEffect(() => {
    if (still() || !ref.current) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t: number) => {
        const k = Math.min(1, Math.max(0, (t - t0) / 1400))
        setN(Math.round(to * (1 - (1 - k) ** 3)))
        if (k < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <strong ref={ref}>{n}</strong>
}

export function Numbers() {
  const items = [
    { n: projects.length, t: 'projects built' },
    { n: experience.length, t: 'professional experiences' },
    { n: languages.length, t: 'working languages' },
    { n: 256, t: 'coding challenges in Programmingo' },
  ]
  return (
    <section className="reveal center">
      <h2 className="head">Less talk.<br />More proof.</h2>
      <div className="nums">
        {items.map((i) => <div key={i.t}><Count to={i.n} /><p className="label">{i.t}</p></div>)}
      </div>
    </section>
  )
}

export function Path() {
  const [vet, work] = [education.slice(0, 2), experience]
  const steps = [
    { k: 'Degree', t: vet[0].title, s: vet[0].school, d: vet[0].note },
    { k: 'Master’s', t: vet[1].title, s: vet[1].school, d: vet[1].note },
    { k: 'Clinic', t: work[1].role, s: work[1].org, d: work[1].points[0] },
    { k: 'In progress', t: education[2].title, s: education[2].school, d: 'Third year.' },
    { k: '2026', t: work[2].role, s: work[2].org, d: work[2].points[0] },
    { k: '2026', t: work[0].role, s: work[0].org, d: work[0].points[0] },
  ]
  return (
    <section id="about">
      <h2 className="head reveal">Two fields,<br />one direction.</h2>
      <p className="lead reveal">{profile.intro[0]}</p>
      <ol className="timeline">
        {steps.map((x, i) => (
          <li key={x.t} className="reveal">
            <div><p className="label">{String(i + 1).padStart(2, '0')}</p><strong>{x.k}</strong></div>
            <div><h3>{x.t}</h3><p className="label">{x.s}</p><p>{x.d}</p></div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Wheel() {
  const [on, setOn] = useState(0)
  return (
    <section className="reveal center">
      <h2 className="head">Three fields,<br />always turning.</h2>
      <div className="wheelbox">
        <div className="wheel" aria-hidden="true"><i style={{ transform: `rotate(${on * 120}deg)` }} /></div>
        <div className="fields">
          {skills.map((g, i) => (
            <button key={g.group} className={i === on ? 'on' : ''} aria-pressed={i === on} onClick={() => setOn(i)}>{String(i + 1).padStart(2, '0')} {g.group}</button>
          ))}
          <p key={on}>{skills[on].items.join(' · ')}</p>
        </div>
      </div>
    </section>
  )
}

const TABS = ['Objective', 'Details', 'Tools', 'Preview'] as const

export function Files() {
  const [open, setOpen] = useState<number | null>(null)
  const [tab, setTab] = useState<(typeof TABS)[number]>('Objective')
  const dlg = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
    document.body.style.overflow = open === null ? '' : 'hidden'
  }, [open])
  const show = (i: number) => { setOpen((i + projects.length) % projects.length); setTab('Objective') }
  const p: Project | null = open === null ? null : projects[open]
  return (
    <section id="work" className="reveal">
      <h2 className="head">Case files <em>open one</em></h2>
      <div className="cabinet">
        <div className="folders">
          {projects.map((x, i) => (
            <button key={x.id} className="folder" style={{ transitionDelay: `${i * 80}ms` }} onClick={() => show(i)}>
              <span className="label">Case {String(i + 1).padStart(2, '0')}</span>
              <b>{x.name}</b>
            </button>
          ))}
        </div>
        <div className="drawer" aria-hidden="true"><i /><i /></div>
      </div>
      <dialog ref={dlg} className="sheet" onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null) }}>
        {p && open !== null && (
          <div>
            <div className="bar">
              <span className="tab">Case {String(open + 1).padStart(2, '0')}</span>
              <span>
                <button aria-label="Previous case" onClick={() => show(open - 1)}>←</button>
                {open + 1} / {projects.length}
                <button aria-label="Next case" onClick={() => show(open + 1)}>→</button>
                <button aria-label="Close" onClick={() => setOpen(null)}>✕</button>
              </span>
            </div>
            <p className="label">{p.kind}</p>
            <h3>{p.name}</h3>
            <div className="tabs">{TABS.map((t) => <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
            {tab === 'Objective' && <p>{p.desc[0]}</p>}
            {tab === 'Details' && <p>{p.desc[1]}</p>}
            {tab === 'Tools' && <ul>{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>}
            {tab === 'Preview' && (p.video
              ? <video key={p.id} controls playsInline preload="metadata" poster={p.poster ? asset(p.poster) : undefined} src={asset(p.video)} />
              : <p>Preview coming soon.</p>)}
            <p className="links">
              {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>}
              {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">Source code ↗</a>}
            </p>
          </div>
        )}
      </dialog>
    </section>
  )
}

const CARDS = [
  { code: 'DVM', t: 'Veterinary Medicine', s: 'Blida 1', stamp: 'Earned' },
  { code: 'MSc', t: 'Pathology focus', s: 'Blida 1', stamp: 'Earned' },
  { code: 'SEC', t: 'Cybersecurity Diploma', s: 'Technoformat · 2026', stamp: '2026' },
  { code: 'BAC', t: 'Scientific Baccalaureate', s: 'Algeria', stamp: 'Earned' },
  { code: 'CS', t: 'Licence in Computer Science', s: 'Bouira', stamp: 'Year 3' },
]

export function Certificates() {
  const [top, setTop] = useState(2)
  return (
    <section className="reveal center">
      <h2 className="head">Earned,<br />and still learning.</h2>
      <div className="fan">
        {CARDS.map((c, i) => (
          <button key={c.code} className={'ticket' + (i === top ? ' on' : '')} style={{ '--i': i - 2 } as React.CSSProperties} onClick={() => setTop(i)}>
            <span className="label">Ibtessam</span>
            <strong>{c.code}</strong>
            <b>{c.t}</b>
            <span className="label">{c.s}</span>
            <span className="stamp">{c.stamp}</span>
            <span className="code" />
          </button>
        ))}
      </div>
    </section>
  )
}

export function Toolkit() {
  return (
    <section className="reveal">
      <h2 className="head center">The toolkit,<br />in practice.</h2>
      <div className="bento">
        <div className="wide"><h3>{experience[0].role}</h3><p className="label">{experience[0].org}</p></div>
        <div><strong>{languages.length}</strong><p className="label">languages</p></div>
        <div>{languages.map((l) => <p key={l.name}>{l.name} <span className="label">{l.level}</span></p>)}</div>
        {skills.map((g) => <div key={g.group}><p className="label">{g.group}</p><ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
      </div>
    </section>
  )
}
