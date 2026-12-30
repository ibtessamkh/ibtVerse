import { useEffect, useState } from 'react'
import { asset, profile } from './data'
import { Certificates, Files, Numbers, Path, Toolkit, Wheel, useReveal } from './Sections'

const readDark = () => {
  try { const v = localStorage.getItem('ibt_mode'); if (v) return v === 'dark' } catch { /* ignore */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function App() {
  const [dark, setDark] = useState(readDark)
  useReveal()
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
        <Numbers />
        <Path />
        <Wheel />
        <Files />
        <Certificates />
        <Toolkit />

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
