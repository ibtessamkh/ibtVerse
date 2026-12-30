import { useEffect, useState } from 'react'
import { asset, education, experience, languages, profile, projects, skills } from './data'

const readDark = () => {
  try { const v = localStorage.getItem('ibt_mode'); if (v) return v === 'dark' } catch { /* ignore */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function App() {
  const [dark, setDark] = useState(readDark)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const toggle = () => {
    setDark(!dark)
    try { localStorage.setItem('ibt_mode', dark ? 'light' : 'dark') } catch { /* ignore */ }
  }

  return (
    <>
      <header className="hero" id="top">
        <p className="corner tl">Curious mind<br />Caring craft</p>
        <div className="top">
          <span>ibtVerse</span>
          <nav>
            <a href="#work">Work</a><i>/</i><a href="#about">About</a><i>/</i><a href="#contact">Contact</a>
          </nav>
        </div>
        <p className="corner tr">Selected work<br />2026 — 2027</p>
        <h1 aria-label={profile.name}>
          <svg viewBox="0 0 1000 330" aria-hidden="true">
            <text x="10" y="318" textLength="980" lengthAdjust="spacingAndGlyphs">IBTESSAM</text>
          </svg>
        </h1>
        <img className="portrait" src={asset('portrait.webp')} alt={profile.name} />
        <div className="role">
          <h2>Veterinary<br />Doctor.</h2>
          <p>Computer Science student · Cybersecurity.<br /> Teaching at the University of Bouira.</p>
        </div>
        <div className="open">
          <p>Now open to</p>
          <strong>2027</strong>
          <p>University<br />applications</p>
          <a className="btn" href={asset(profile.cv)} download>Download CV</a>
        </div>
      </header>

      <button className="mode" onClick={toggle} aria-pressed={dark}>{dark ? '☀ Light' : '☾ Dark'}</button>

      <main>
        <section id="work">
          <h2 className="title">Selected Work</h2>
          {projects.map((p, n) => (
            <article key={p.id} className="project">
              <div className={'media' + (p.vertical ? ' vert' : '')}>
                {p.video
                  ? <video controls playsInline preload="none" poster={p.poster ? asset(p.poster) : undefined} src={asset(p.video)} />
                  : <span>{p.name}</span>}
              </div>
              <div>
                <p className="label">{String(n + 1).padStart(2, '0')} — {p.kind}</p>
                <h3>{p.name}</h3>
                {p.desc.map((d) => <p key={d}>{d}</p>)}
                <p className="label">{p.stack.join('  /  ')}</p>
                <p className="links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>}
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">Source code ↗</a>}
                </p>
              </div>
            </article>
          ))}
        </section>

        <section id="about">
          <h2 className="title">About</h2>
          <div className="intro">{profile.intro.map((t) => <p key={t}>{t}</p>)}</div>

          <h3 className="sub">Experience</h3>
          {experience.map((e) => (
            <div key={e.role} className="row">
              <p className="label">{e.when}</p>
              <div><h4>{e.role}</h4><p>{e.org}</p><ul>{e.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
          ))}

          <h3 className="sub">Education</h3>
          {education.map((e) => (
            <div key={e.title} className="row">
              <p className="label">{e.school}</p>
              <div><h4>{e.title}</h4><p>{e.note}</p></div>
            </div>
          ))}

          <h3 className="sub">Skills</h3>
          {skills.map((s) => (
            <div key={s.group} className="row">
              <p className="label">{s.group}</p>
              <p>{s.items.join(' · ')}</p>
            </div>
          ))}

          <h3 className="sub">Languages</h3>
          {languages.map((l) => (
            <div key={l.name} className="row">
              <p className="label">{l.name}</p>
              <p>{l.level}</p>
            </div>
          ))}
        </section>

        <footer id="contact">
          <h2 className="title">Let’s talk</h2>
          <p><a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p className="links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={asset(profile.cv)} download>CV (PDF) ↓</a>
          </p>
          <p className="label">{profile.location} · <span dir="rtl">{profile.arabic}</span></p>
        </footer>
      </main>
    </>
  )
}
