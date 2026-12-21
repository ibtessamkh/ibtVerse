import { useEffect, useRef, useState } from 'react'
import type { ReactNode, PointerEvent as RPE } from 'react'
import { asset, notebookTasks, profile, projects, stickers, themes } from './data'
import { BooksIcon, FolderIcon, GlobeIcon, Glyph, MailIcon, NotebookIcon, PaperIcon, ResumeIcon, ShieldIcon } from './icons'
import { ContactView, CyberView, EducationView, ExperienceView, LanguagesView, ProjectsView, ProjectView, ResumeView } from './Windows'

type Win = { id: string; from?: string; title: string; z: number; x: number; y: number; max: boolean; min: boolean }
type Sticker = { e: string; x: number; y: number; r: number }

const read = <T,>(k: string, d: T): T => {
  try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d } catch { return d }
}
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* ignore */ } }

const ICONS: { id: string; label: string; icon: ReactNode }[] = [
  { id: 'projects', label: 'Projects', icon: <FolderIcon /> },
  { id: 'experience', label: 'Experience', icon: <PaperIcon /> },
  { id: 'education', label: 'Education', icon: <BooksIcon /> },
  { id: 'resume', label: 'Resume', icon: <ResumeIcon /> },
  { id: 'p:notebook', label: 'Notebook', icon: <NotebookIcon /> },
  { id: 'cyber', label: 'Skills & Cyber', icon: <ShieldIcon /> },
  { id: 'languages', label: 'Languages', icon: <GlobeIcon /> },
  { id: 'contact', label: 'Contact', icon: <MailIcon /> },
]

function titleOf(id: string) {
  if (id.startsWith('p:')) return projects.find((p) => p.id === id.slice(2))?.name ?? 'Project'
  return ICONS.find((i) => i.id === id)?.label ?? id
}

function Weather({ city, lat, lon }: { city: string; lat: number; lon: number }) {
  const [t, setT] = useState<number | null>(null)
  useEffect(() => {
    const c = new AbortController()
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`, { signal: c.signal })
      .then((r) => r.json())
      .then((j) => setT(Math.round(j.current.temperature_2m)))
      .catch(() => setT(null))
    return () => c.abort()
  }, [lat, lon])
  return (
    <div className="widget weather">
      <small>{city}</small>
      <b>{t === null ? '—' : `${t}°`}</b>
      <span>☀︎ Now</span>
    </div>
  )
}

function MiniNotebook() {
  const [done, setDone] = useState<string[]>(() => read('ibt_nb', []))
  const toggle = (t: string) => {
    const n = done.includes(t) ? done.filter((x) => x !== t) : [...done, t]
    setDone(n); write('ibt_nb', n)
  }
  return (
    <div className="widget nb">
      <small>Today</small>
      {notebookTasks.map((t) => (
        <button key={t} className={done.includes(t) ? 'on' : ''} onClick={() => toggle(t)}>
          <span>{t}</span>
        </button>
      ))}
    </div>
  )
}

function Clock() {
  const [n, setN] = useState(new Date())
  useEffect(() => { const i = setInterval(() => setN(new Date()), 15000); return () => clearInterval(i) }, [])
  return <span>{n.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })} · {n.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
}

function Window({ w, focus, close, back, toggleMax, move, children }: {
  w: Win; focus: () => void; close: () => void; back?: () => void; toggleMax: () => void; move: (x: number, y: number) => void; children: ReactNode
}) {
  const drag = useRef<{ dx: number; dy: number } | null>(null)
  const down = (e: RPE) => {
    focus()
    if (w.max || (e.target as HTMLElement).closest('button')) return
    drag.current = { dx: e.clientX - w.x, dy: e.clientY - w.y }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const mv = (e: RPE) => {
    if (!drag.current) return
    move(Math.max(0, e.clientX - drag.current.dx), Math.max(28, e.clientY - drag.current.dy))
  }
  return (
    <div
      className={'win' + (w.max ? ' max' : '')}
      style={{ zIndex: 20 + w.z, left: w.x, top: w.y }}
      onPointerDown={focus}
      role="dialog"
      aria-label={w.title}
    >
      <div className="bar" onPointerDown={down} onPointerMove={mv} onPointerUp={() => (drag.current = null)} onDoubleClick={toggleMax}>
        <div className="lights">
          <button className="l r" aria-label="Close" onClick={close} />
          <button className="l y" aria-label="Minimize" onClick={close} />
          <button className="l g" aria-label="Maximize" onClick={toggleMax} />
        </div>
        <span className="wt">{w.title}</span>
        {back && <button className="nav back" onClick={back}>‹ Back</button>}
        <button className="nav x" aria-label="Close" onClick={close}>✕</button>
      </div>
      <div className="body">{children}</div>
    </div>
  )
}

export default function App() {
  const [wins, setWins] = useState<Win[]>([])
  const [theme, setTheme] = useState<string>(() => read('ibt_theme', 'sky'))
  const [placed, setPlaced] = useState<Sticker[]>(() => read('ibt_stickers', []))
  const [sMode, setSMode] = useState(false)
  const [pick, setPick] = useState(stickers[0])
  const [menu, setMenu] = useState<string | null>(null)
  const [dockOpen, setDockOpen] = useState(false)
  const zc = useRef(1)

  useEffect(() => { document.documentElement.dataset.theme = theme; write('ibt_theme', theme) }, [theme])
  useEffect(() => write('ibt_stickers', placed), [placed])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (sMode) setSMode(false)
      else if (menu) setMenu(null)
      else setWins((w) => { const top = Math.max(0, ...w.map((y) => y.z)); return w.filter((x) => x.z !== top) })
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [sMode, menu])

  const open = (id: string, from?: string) => {
    setMenu(null); setDockOpen(false)
    setWins((ws) => {
      const z = ++zc.current
      const ex = ws.find((w) => w.id === id)
      if (ex) return ws.map((w) => (w.id === id ? { ...w, z } : w))
      const n = ws.length
      const small = window.innerWidth < 760
      const wide = window.innerWidth
      return [...ws, { id, from, title: titleOf(id), z, x: small ? 0 : Math.max(20, (wide - 760) / 2 + n * 26 - 40), y: small ? 28 : 70 + n * 26, max: small, min: false }]
    })
  }
  const focus = (id: string) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z: ++zc.current } : w)))
  const close = (id: string) => setWins((ws) => ws.filter((w) => w.id !== id))
  const toggleMax = (id: string) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, max: !w.max } : w)))
  const move = (id: string, x: number, y: number) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, x, y } : w)))

  const body = (id: string): ReactNode => {
    if (id.startsWith('p:')) { const p = projects.find((q) => q.id === id.slice(2)); return p ? <ProjectView p={p} /> : null }
    switch (id) {
      case 'projects': return <ProjectsView open={(i) => open('p:' + i, 'projects')} />
      case 'experience': return <ExperienceView />
      case 'education': return <EducationView />
      case 'resume': return <ResumeView />
      case 'cyber': return <CyberView />
      case 'languages': return <LanguagesView />
      case 'contact': return <ContactView />
      default: return null
    }
  }

  const place = (e: React.MouseEvent) => {
    setPlaced((s) => [...s, { e: pick, x: e.clientX, y: e.clientY, r: Math.round(Math.random() * 30 - 15) }])
  }

  const dock = [
    { id: 'projects', g: Glyph.folder, t: 'Projects' },
    { id: 'p:lamsa', g: Glyph.cake, t: 'LAMSA' },
    { id: 'p:eilda', g: Glyph.nails, t: 'Eilda Nails' },
    { id: 'p:hafid', g: Glyph.car, t: 'Hafid Auto École' },
    { id: 'p:notebook', g: Glyph.note, t: 'My Daily Notebook' },
    { id: 'p:campus', g: Glyph.campus, t: 'Campus Travail' },
    { id: 'resume', g: Glyph.cv, t: 'Resume' },
    { id: 'contact', g: Glyph.mail, t: 'Contact' },
  ]

  return (
    <div className={'desk' + (wins.some((w) => !w.min) ? ' has-win' : '') + (sMode ? ' stick' : '')}>
      <header className="menubar">
        <div className="mb-l">
          <b className="leaf">🍁 ibtVerse</b>
          {(['File', 'Help', 'Customization'] as const).map((m) => (
            <div key={m} className="mi">
              <button onClick={() => setMenu(menu === m ? null : m)}>{m}</button>
              {menu === m && (
                <div className="dd">
                  {m === 'File' && <>
                    <button onClick={() => open('projects')}>Open Projects</button>
                    <button onClick={() => open('resume')}>Open Resume</button>
                    <button onClick={() => setWins([])}>Close all windows</button>
                  </>}
                  {m === 'Help' && <>
                    <button onClick={() => open('contact')}>Contact me</button>
                    <a href={profile.github} target="_blank" rel="noreferrer">My GitHub ↗</a>
                  </>}
                  {m === 'Customization' && <>
                    {themes.map((t) => <button key={t.id} onClick={() => { setTheme(t.id); setMenu(null) }}>Theme · {t.label}</button>)}
                    <button onClick={() => { setSMode(true); setMenu(null) }}>Place stickers</button>
                    <button onClick={() => { setPlaced([]); setMenu(null) }}>Clear stickers</button>
                  </>}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mb-r"><Clock /></div>
      </header>

      <div className="stage" onClick={() => { setDockOpen(false); if (menu) setMenu(null) }}>
        <section className="hello">
          <img className="av" src={asset('avatar.jpg')} alt={profile.name} />
          <small className="role">{profile.role}</small>
          <h1>{profile.name}<span dir="rtl">{profile.arabic}</span></h1>
          <p>{profile.intro[0]}</p>
          <button className="more" onClick={() => open('resume')}>MORE ABOUT ME →</button>
        </section>

        <section className="icons" aria-label="Desktop">
          {ICONS.map((i) => (
            <button key={i.id} className="dicon" onClick={() => open(i.id)}>
              <span className="pic">{i.icon}</span>
              <span className="lbl">{i.label}</span>
            </button>
          ))}
        </section>

        <aside className="widgets">
          <div className="widget dots">
            {themes.map((t) => (
              <button key={t.id} aria-label={t.label} className={theme === t.id ? 'on' : ''} style={{ background: t.dot }} onClick={() => setTheme(t.id)} />
            ))}
          </div>
          <div className="wrow">
            <Weather city="Sour El Ghozlane" lat={36.15} lon={3.69} />
            <Weather city="Bouira" lat={36.37} lon={3.9} />
          </div>
          <div className="widget learn">
            <small>Currently learning</small>
            <b>Cybersecurity</b>
            <span>TryHackMe · Hack The Box</span>
          </div>
          <MiniNotebook />
        </aside>
      </div>

      <nav className={'dock' + (dockOpen ? ' open' : '')} aria-label="Dock">
        <button className="fab" aria-label="Menu" aria-expanded={dockOpen} onClick={() => setDockOpen(!dockOpen)}>{dockOpen ? '✕' : '⌘'}</button>
        {dock.map((d) => (
          <button key={d.id} className="di" title={d.t} aria-label={d.t} onClick={() => open(d.id)}>{d.g}<em>{d.t}</em></button>
        ))}
        <i className="sep" />
        <button className="di" title="Stickers" aria-label="Stickers" onClick={() => { setSMode(true); setDockOpen(false) }}>✨<em>Stickers</em></button>
      </nav>

      <div className="backdrop" onClick={() => setWins((ws) => { const t = Math.max(0, ...ws.map((y) => y.z)); return ws.filter((x) => x.z !== t) })} />
      {wins.map((w) => (
        <Window key={w.id} w={w} focus={() => focus(w.id)} close={() => close(w.id)} back={w.from ? () => { close(w.id); open(w.from!) } : undefined} toggleMax={() => toggleMax(w.id)} move={(x, y) => move(w.id, x, y)}>
          {body(w.id)}
        </Window>
      ))}

      {placed.map((s, i) => (
        <span key={i} className="stk" style={{ left: s.x, top: s.y, transform: `translate(-50%,-50%) rotate(${s.r}deg)` }}>{s.e}</span>
      ))}

      {sMode && (
        <>
          <div className="catch" onClick={place} onContextMenu={(e) => { e.preventDefault(); setSMode(false) }} />
          <div className="picker">
            {stickers.map((s) => <button key={s} className={s === pick ? 'on' : ''} onClick={() => setPick(s)}>{s}</button>)}
          </div>
          <div className="toast">
            click to place · Esc / right-click / ✕ to stop
            <button onClick={() => setSMode(false)} aria-label="Stop">✕</button>
          </div>
        </>
      )}
    </div>
  )
}
