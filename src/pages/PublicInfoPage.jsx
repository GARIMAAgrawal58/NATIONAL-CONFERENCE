import { useEffect, useState } from 'react'
import { ArrowDownToLine, ArrowRight, MapPin, Mic2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/ui/PageIntro'
import StatusBadge from '../components/ui/StatusBadge'
import { publicPageContent } from '../data/publicPages'
import { previewItems } from '../config/conference'

function Section({ section }) {
  return <section className="info-section"><div className="info-section-heading"><span className="nc-eyebrow">REFERENCE / {section.title.toUpperCase()}</span><h2>{section.title}</h2></div>
    {section.body && <p className="info-body">{section.body}</p>}
    {section.list && <ul className="editorial-list">{section.list.map((item,i)=><li key={`${item}-${i}`}><span>{String(i+1).padStart(2,'0')}</span>{item}</li>)}</ul>}
    {section.steps && <ol className="process-list">{section.steps.map((item,i)=><li key={item}><span>{String(i+1).padStart(2,'0')}</span><p>{item}</p></li>)}</ol>}
    {section.people && <div className="placeholder-grid">{section.people.map((person,i)=><article key={person}><div className="placeholder-avatar"><span>{String(i+1).padStart(2,'0')}</span><Mic2 size={20}/></div><StatusBadge tone="placeholder">PLACEHOLDER</StatusBadge><strong>{person}</strong><small>Profile to be announced</small></article>)}</div>}
    {section.downloads && <div className="download-list">{section.downloads.map((name,i)=><div key={name}><span className="download-number">0{i+1}</span><div><strong>{name}</strong><small>File not available yet · Placeholder</small></div><button type="button" disabled aria-label={`${name}, file not available`}><ArrowDownToLine size={17}/>Unavailable</button></div>)}</div>}
    {section.announcements && <div className="announcement-list">{section.announcements.map((item,i)=><article key={item.title}><div className="announcement-meta"><span className="nc-eyebrow">{item.category} · {item.date}</span><span>{String(i+1).padStart(2,'0')}</span></div><h3>{item.title}</h3><p>{item.detail}</p><StatusBadge tone="sample">DEMO LISTING</StatusBadge></article>)}</div>}
  </section>
}

function ScheduleDemo() {
  const [day, setDay] = useState(1)
  return <div className="schedule-demo"><div className="schedule-demo-head"><div><span className="nc-eyebrow">Program interface</span><h2>Session timeline</h2></div><StatusBadge tone="sample">DEMONSTRATION DATA</StatusBadge></div><div className="day-tabs" role="tablist" aria-label="Schedule day">{['Day 01','Day 02'].map((label,i)=><button key={label} role="tab" aria-selected={day===i+1} className={day===i+1?'active':''} onClick={()=>setDay(i+1)}>{label}<small>To Be Announced</small></button>)}</div><div className="timeline">{(day===1?previewItems.schedule:[['Poster presentations','Timing to be announced'],['Panel discussion','Timing to be announced'],['Closing session','Timing to be announced']]).map(([name,time],i)=><article key={name}><span className="timeline-time">{time}</span><span className="timeline-dot"/><div><small>SESSION 0{i+1} · {i===0?'PLENARY':'TECHNICAL'}</small><h3>{name}</h3><p><MapPin size={13}/> Venue to be announced <span>·</span> Speaker to be announced</p></div></article>)}</div><p className="nc-disclosure"><span/>Illustrative sessions only. This schedule is not official.</p></div>
}

function LiveAnnouncements() {
  const [announcements, setAnnouncements] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch('/api/public/announcements', {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]),
        })
        if (!response.ok) throw new Error('Announcements request failed')
        const { data } = await response.json()
        if (!Array.isArray(data)) throw new Error('Invalid announcements response')
        if (!controller.signal.aborted) setAnnouncements(data)
      } catch {
        if (!controller.signal.aborted) setFailed(true)
      }
    }

    load()
    return () => controller.abort()
  }, [])

  if (failed) return <p role="alert">Announcements are temporarily unavailable.</p>
  if (announcements === null) return <p role="status">Loading announcements…</p>
  if (!announcements.length) return <p>No announcements have been published yet.</p>

  return <div className="announcement-list">
    {announcements.map(({ id, title, description }) => <article key={id}>
      <h2>{title}</h2>
      <p>{description}</p>
    </article>)}
  </div>
}

export default function PublicInfoPage({ pageKey }) {
  const page = publicPageContent[pageKey]
  if (!page) return null
  const crumb = pageKey === 'papers' ? 'Call for Papers' : page.title
  return <div className="content-page"><PageIntro eyebrow={page.eyebrow} title={page.title} lead={page.lead} crumbs={[crumb]} />
    {pageKey === 'schedule' ? <ScheduleDemo/> : <div className="info-content">{pageKey === 'announcements' ? <LiveAnnouncements/> : page.sections.map((section)=><Section key={section.title} section={section}/>)}</div>}
    {pageKey === 'papers' && <div className="content-cta"><div><span className="nc-eyebrow">Prepare to contribute</span><h2>Submission dates · To Be Announced</h2><p>Use the demonstration portal to preview the author workflow. No paper is sent to a server.</p></div><div className="content-cta-actions"><Link className="nc-button nc-button-navy" to="/submit-paper">Open paper submission <ArrowRight size={15}/></Link><Link className="nc-inline-link" to="/downloads">Paper template <ArrowRight size={14}/></Link></div></div>}
    {pageKey === 'tracks' && <div className="content-cta"><div><span className="nc-eyebrow">Author resources</span><h2>Paper formatting details are pending.</h2><p>Official templates and guidelines will be made available in the resource library.</p></div><Link className="nc-button nc-button-navy" to="/downloads">Browse downloads <ArrowRight size={15}/></Link></div>}
  </div>
}
