import { useEffect, useRef, useState } from 'react'
import { asset, projects } from './data'
import { FLAT, useProgress } from './scroll'

const TABS = ['Objective', 'Details', 'Tools', 'Preview'] as const
const two = (n: number) => String(n).padStart(2, '0')
type Cabinet = ReturnType<typeof import('./cabinet').createCabinet>

export default function Files() {
  const [open, setOpen] = useState<number | null>(null)
  const [plain, setPlain] = useState(() => window.matchMedia(FLAT).matches)
  const dlg = useRef<HTMLDialogElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const cab = useRef<Cabinet | null>(null)
  const progress = useRef(0)
  const draw = () => {
    const el = ref.current
    if (el) cab.current?.render(progress.current, Array.from(el.querySelectorAll<HTMLElement>('.paper')))
  }
  const ref = useProgress<HTMLElement>('pin', (p) => { progress.current = p; ref.current?.classList.toggle('ready', p > 0.76); draw() })

  useEffect(() => {
    const q = window.matchMedia(FLAT)
    const on = () => setPlain(q.matches)
    q.addEventListener('change', on)
    return () => q.removeEventListener('change', on)
  }, [])

  // load three.js only when the section is close; fall back to plain folders without WebGL
  useEffect(() => {
    if (plain || !ref.current) return
    let dead = false
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      import('./cabinet').then(({ createCabinet }) => {
        if (dead || !canvas.current) return
        cab.current = createCabinet(canvas.current, projects.length)
        draw()
      }).catch(() => setPlain(true))
    }, { rootMargin: '100%' })
    io.observe(ref.current)
    return () => { dead = true; io.disconnect(); cab.current?.dispose(); cab.current = null }
  }, [plain])

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
    document.body.style.overflow = open === null ? '' : 'hidden'
    d.scrollTo(0, 0)
  }, [open])

  const show = (i: number) => setOpen((i + projects.length) % projects.length)
  const jump = (t: string) => dlg.current?.querySelector(`[data-s="${t}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const p = open === null ? null : projects[open]

  return (
    <section className={'pinned filesec' + (plain ? ' plain' : '')} ref={ref}>
      <span id="work" className="anchor" />
      <div className="pin">
        <h2 className="head">Case files <em>opened &amp; reviewed</em></h2>
        {!plain && <canvas ref={canvas} aria-hidden="true" />}
        <div className="folders">
          {projects.map((x, i) => (
            <button key={x.id} className="folder" style={{ '--i': i } as React.CSSProperties} onClick={() => show(i)}>
              <span className="paper" />
              <span className="label">{two(i + 1)} · {x.kind.split(' · ')[0]}</span>
              <b>{x.name}</b>
              <span className="openit label">Open file</span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dlg} className="sheet" onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null) }}>
        {p && open !== null && (
          <div className="page" key={p.id}>
            <div className="bar">
              <span className="tab">Case {two(open + 1)}</span>
              <span>
                <button aria-label="Previous case" onClick={() => show(open - 1)}>←</button>
                {two(open + 1)} / {two(projects.length)}
                <button aria-label="Next case" onClick={() => show(open + 1)}>→</button>
                <button aria-label="Close" onClick={() => setOpen(null)}>✕</button>
              </span>
            </div>
            <p className="label">{two(open + 1)} · {p.kind}</p>
            <h3>{p.name}</h3>
            <dl>
              <div><dt>Ref</dt><dd>IBT-{two(open + 1)}</dd></div>
              <div><dt>Status</dt><dd>{p.live ? 'Live online' : 'Project'}</dd></div>
              <div><dt>Type</dt><dd>{p.kind}</dd></div>
              <div><dt>Built with</dt><dd>{p.stack.slice(0, 2).join(', ')}</dd></div>
            </dl>
            <div className="tabs">{TABS.map((t) => <button key={t} onClick={() => jump(t)}>{t}</button>)}</div>
            <section data-s="Objective"><h4>01 · Objective</h4><p>{p.desc[0]}</p></section>
            <section data-s="Details"><h4>02 · Details</h4>{p.desc.slice(1).map((d) => <p key={d}>{d}</p>)}</section>
            <section data-s="Tools"><h4>03 · Tools</h4><ol>{p.stack.map((s) => <li key={s}>{s}</li>)}</ol></section>
            <section data-s="Preview">
              <h4>04 · Preview</h4>
              {p.video
                ? <video controls playsInline preload="metadata" poster={p.poster ? asset(p.poster) : undefined} src={asset(p.video)} />
                : <p>Preview coming soon.</p>}
            </section>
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
