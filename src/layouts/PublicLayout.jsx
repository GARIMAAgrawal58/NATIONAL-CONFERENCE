import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { conference, placeholders } from '../config/conference'
import { publicNavGroups } from '../config/routes'

function Brand() {
  return <Link to="/" className="nc-brand" aria-label="National Conference home"><img className="nc-brand-logo" src="/logo-bsa.png" alt="BSA College of Engineering & Technology" /></Link>
}

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeGroup, setActiveGroup] = useState('')
  return <div className="nc-public">
    <div className="nc-announcement"><span className="gold-dot" />Conference dates & paper submission <strong>{placeholders.toBeAnnounced}</strong><Link to="/announcements" aria-label="Read announcements"><ArrowRight size={14} /></Link></div>
    <header className="nc-header">
      <Brand />
      <button className="nc-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="nc-main-nav" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={17}/> : <Menu size={17}/>}<span className="menu-toggle-label">{menuOpen ? 'Close' : 'Menu'}</span></button>
      <nav className={`nc-main-nav ${menuOpen ? 'is-open' : ''}`} id="nc-main-nav" aria-label="Main navigation">
        <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
        {publicNavGroups.map((group) => <div className={`nc-nav-group ${activeGroup === group.label ? 'is-expanded' : ''}`} key={group.label}>
          <button type="button" aria-expanded={activeGroup === group.label} onClick={() => setActiveGroup(activeGroup === group.label ? '' : group.label)}>{group.label}<ChevronDown size={14} /></button>
          <div className="nc-nav-menu">{group.items.map(([label, to]) => <NavLink key={to} to={to} onClick={() => { setMenuOpen(false); setActiveGroup('') }}>{label}</NavLink>)}</div>
        </div>)}
        <Link className="nc-login-link" to="/login" onClick={() => setMenuOpen(false)}>Sign in</Link>
        <Link className="nc-header-cta" to="/registration" onClick={() => setMenuOpen(false)}>Register <ArrowRight size={14} /></Link>
      </nav>
    </header>
    <main className="nc-main"><Outlet /></main>
    <footer className="nc-footer">
      <div className="nc-footer-top"><div className="nc-footer-brand"><Brand /><p>A multidisciplinary academic gathering hosted in Mathura. Official conference information will be updated here when confirmed.</p></div>
        <div><h3>Conference</h3><Link to="/about">About</Link><Link to="/call-for-papers">Call for Papers</Link><Link to="/tracks">Research Tracks</Link><Link to="/important-dates">Important Dates</Link><Link to="/publication">Publication information</Link></div>
        <div><h3>Participate</h3><Link to="/registration">Registration</Link><Link to="/submit-paper">Submit a Paper</Link><Link to="/speakers">Speakers</Link><Link to="/committee">Committee</Link></div>
        <div><h3>Information</h3><Link to="/events">Upcoming events</Link><Link to="/schedule">Schedule</Link><Link to="/downloads">Downloads</Link><Link to="/announcements">Announcements</Link><Link to="/contact">Contact</Link></div>
      </div>
      <div className="nc-footer-bottom"><span>{conference.institution}</span><span>Mathura, Uttar Pradesh, India</span><Link to="/login">Author sign in</Link></div>
    </footer>
  </div>
}
