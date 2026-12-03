import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, Bell, ChevronDown, LogOut, PanelLeftClose, Search, LayoutDashboard, UsersRound, ClipboardList, Files, UserRoundSearch, CreditCard, Mic2, Users, Network, CalendarDays, Megaphone, Download, Settings2 } from 'lucide-react'
import { adminNav } from '../config/routes'

const Icons = { LayoutDashboard, UsersRound, ClipboardList, Files, UserRoundSearch, CreditCard, Mic2, Users, Network, CalendarDays, Megaphone, Download, Settings2 }

export default function AdminLayout() {
  const location = useLocation()
  const current = adminNav.find(([, path]) => path === location.pathname)?.[0] || 'Overview'
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  return <div className="portal-layout admin-layout">
    <aside className="portal-sidebar admin-sidebar"><Link className="portal-brand" to="/admin/dashboard"><span className="portal-brand-mark">B</span><span><strong>Conference</strong><small>ORGANIZER CONSOLE</small></span></Link>
      <div className="admin-workspace"><span className="workspace-avatar">NC</span><span><strong>National Conference</strong><small>Demo workspace</small></span><ChevronDown size={15} /></div>
      <div className="portal-side-label">OPERATIONS · DEMO</div><nav aria-label="Admin navigation">{adminNav.map(([label, path, icon]) => { const Icon = Icons[icon]; return <NavLink key={path} to={path} end><Icon size={16} /><span>{label}</span>{path === '/admin/registrations' && <b>8</b>}</NavLink> })}</nav>
      <Link className="portal-back" to="/"><ArrowUpRight size={15} /> View public website</Link>
    </aside>
    <div className="portal-main"><header className="portal-topbar admin-topbar"><div className="admin-breadcrumb"><PanelLeftClose size={17} /><span>Admin</span><b>/</b><strong>{current}</strong></div><div className="admin-top-actions"><span className="admin-demo-pill"><i /> DEMO DATA</span><Link className="icon-button" aria-label="Search records" to="/admin/participants"><Search size={18} /></Link><button type="button" className="icon-button" aria-expanded={notificationsOpen} aria-label="Toggle notifications" onClick={()=>setNotificationsOpen(!notificationsOpen)}><Bell size={18} /><i /></button><span className="portal-avatar admin-avatar">AD</span><Link aria-label="Sign out" to="/admin/login" className="signout-link"><LogOut size={17} /></Link></div></header>{notificationsOpen&&<div className="portal-notification-popover admin-notification-popover" role="status"><strong>DEMO ALERT</strong><span>Sample review queue has 8 items for interface preview.</span><Link to="/admin/papers" onClick={()=>setNotificationsOpen(false)}>Open paper queue</Link></div>}<main className="portal-content admin-content"><Outlet /></main></div>
  </div>
}
