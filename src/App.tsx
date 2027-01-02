import { useEffect, useState } from 'react'
import { asset, profile } from './data'
import { About, Certificates, Path, Toolkit, Wheel, useReveal } from './Sections'
import Files from './Files'
import Hero from './Hero'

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
      <Hero />

      <button className="mode" onClick={toggle} aria-pressed={dark}>{dark ? '☀ Light' : '☾ Dark'}</button>

      <main>
        <Path />
        <About />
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
            <a href={asset(profile.cv)} download>CV English ↓</a>
            <a href={asset(profile.cvFr)} download>CV Français ↓</a>
          </p>
          <p className="label">{profile.location} · <span dir="rtl">{profile.arabic}</span></p>
        </footer>
      </main>
    </>
  )
}
