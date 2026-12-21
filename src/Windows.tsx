import { asset, education, experience, languages, profile, projects, skills } from './data'
import type { Project } from './data'

export function ProjectView({ p }: { p: Project }) {
  return (
    <div className="proj">
      <div className={'media' + (p.vertical ? ' vert' : '')}>
        {p.video ? (
          <video controls playsInline preload="metadata" poster={p.poster ? asset(p.poster) : undefined} src={asset(p.video)} />
        ) : (
          <div className="soon">{p.note ?? 'Preview coming soon.'}</div>
        )}
      </div>
      <div className="info">
        <span className="chip">{p.kind}</span>
        <h2>{p.name}</h2>
        {p.desc.map((d) => <p key={d}>{d}</p>)}
        <div className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
        <div className="links">
          {p.live && <a className="btn" href={p.live} target="_blank" rel="noreferrer">Visit live site ↗</a>}
          {p.repo && <a className="btn ghost" href={p.repo} target="_blank" rel="noreferrer">Source code ↗</a>}
        </div>
      </div>
    </div>
  )
}

export function ProjectsView({ open }: { open: (id: string) => void }) {
  return (
    <div className="pgrid">
      {projects.map((p) => (
        <button key={p.id} className="pcard" onClick={() => open(p.id)}>
          <div className="thumb" style={p.poster ? { backgroundImage: `url(${asset(p.poster)})` } : undefined}>
            {!p.poster && <span>{p.name.slice(0, 1)}</span>}
          </div>
          <strong>{p.name}</strong>
          <small>{p.kind}</small>
        </button>
      ))}
    </div>
  )
}

export function ExperienceView() {
  return (
    <div className="doc">
      {experience.map((e) => (
        <section key={e.role} className="note">
          <h3>{e.role}</h3>
          <p className="meta">{e.org} · {e.when}</p>
          <ul>{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      ))}
    </div>
  )
}

export function EducationView() {
  return (
    <div className="doc">
      {education.map((e) => (
        <section key={e.title} className="note">
          <h3>{e.title}</h3>
          <p className="meta">{e.school}</p>
          {e.note && <p>{e.note}</p>}
        </section>
      ))}
    </div>
  )
}

export function ResumeView() {
  return (
    <div className="doc center">
      <img className="bigav" src={asset('avatar.jpg')} alt={profile.name} />
      <h2>{profile.name}</h2>
      <p className="meta">{profile.role} · {profile.location}</p>
      <div className="links">
        <a className="btn" href={asset(profile.cv)} download>Download CV (PDF)</a>
        <a className="btn ghost" href={asset(profile.cv)} target="_blank" rel="noreferrer">Open in new tab</a>
      </div>
    </div>
  )
}

export function CyberView() {
  return (
    <div className="doc">
      {skills.map((s) => (
        <section key={s.group} className="note">
          <h3>{s.group}</h3>
          <div className="tags">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
        </section>
      ))}
    </div>
  )
}

export function LanguagesView() {
  return (
    <div className="doc">
      {languages.map((l) => (
        <section key={l.name} className="note">
          <h3>{l.name} <small>{l.level}</small></h3>
          <div className="bar"><i style={{ width: l.pct + '%' }} /></div>
        </section>
      ))}
    </div>
  )
}

export function ContactView() {
  return (
    <div className="doc center">
      <h2>Let’s talk</h2>
      <p className="meta">{profile.location}</p>
      <div className="links col">
        <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
    </div>
  )
}
