import { useEffect, useRef, useState } from 'react'
import { asset, projects } from './data'
import { FLAT, useProgress } from './scroll'
import { createFrames } from './frames'

const TABS = ['Objective', 'Details', 'Tools', 'Preview'] as const
const two = (n: number) => String(n).padStart(2, '0')
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x) }

/** Each folder rises out of the open drawer, then flies to its place in the grid. */
function fly(section: HTMLElement, p: number, flat: boolean) {
  const box = section.querySelector<HTMLElement>('.folders')
  const canvas = section.querySelector('canvas')
  if (!box) return
  const size = canvas ? Math.min(canvas.offsetWidth, canvas.offsetHeight) : 0
  section.querySelectorAll<HTMLElement>('.folder').forEach((el, i) => {
    const k = clamp((p - 0.38 - i * 0.028) / 0.28)
    if (flat || !canvas || k >= 1) {
      el.style.translate = el.style.scale = el.style.opacity = ''
      return
    }
    // drawer mouth, in the coordinates of the folder grid
    const x = canvas.offsetLeft + canvas.offsetWidth / 2 - box.offsetLeft - el.offsetLeft - el.offsetWidth / 2
    const y = canvas.offsetTop + canvas.offsetHeight / 2 + size * 0.02 - box.offsetTop - el.offsetTop - 45
    const rise = ease(k / 0.35), go = ease((k - 0.35) / 0.65)
    el.style.translate = `${x * (1 - go)}px ${(y - rise * size * 0.16) * (1 - go)}px`
    el.style.scale = String(0.55 + go * 0.45)
    el.style.opacity = String(clamp(k * 8))
  })
}

export default function Files() {
  const [open, setOpen] = useState<number | null>(null)
  const [plain, setPlain] = useState(() => window.matchMedia(FLAT).matches)
  const dlg = useRef<HTMLDialogElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const frames = useRef(createFrames('cab', 40))
  const ref = useProgress<HTMLElement>('pin', (p) => {
    const el = ref.current
    if (!el) return
    el.classList.toggle('ready', p > 0.76)
    frames.current.seek(p / 0.38)
    fly(el, p, window.matchMedia(FLAT).matches)
  })

  useEffect(() => {
    const q = window.matchMedia(FLAT)
    const on = () => setPlain(q.matches)
    q.addEventListener('change', on)
    return () => q.removeEventListener('change', on)
  }, [])

  // fetch the frames only when the section is close
  useEffect(() => {
    if (plain) {
      if (ref.current) fly(ref.current, 1, true)
      return
    }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || !canvas.current) return
      io.disconnect()
      frames.current.load(canvas.current)
    }, { rootMargin: '150%' })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [plain, ref])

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
        {!plain && <canvas ref={canvas} width={900} height={900} aria-hidden="true" />}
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
