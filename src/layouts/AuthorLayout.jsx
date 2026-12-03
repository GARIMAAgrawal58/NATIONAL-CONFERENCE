import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowLeft, Bell, LogOut, LayoutDashboard, FileText, Upload, ClipboardCheck, ReceiptText, UserRound } from 'lucide-react'
import { authorNav } from '../config/routes'
import { mockParticipant } from '../data/mockData'

const Icons = { LayoutDashboard, FileText, Upload, ClipboardCheck, ReceiptText, UserRound }

export default function AuthorLayout() {
  const location = useLocation()
  const current = authorNav.find(([, path]) => path === location.pathname)?.[0] || 'Author portal'
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  return <div className="portal-layout author-layout">
    <aside className="portal-sidebar"><Link className="portal-brand" to="/"><span className="portal-brand-mark">B</span><span><strong>Conference</strong><small>AUTHOR PORTAL</small></span></Link>
      <div className="portal-side-label">Workspace</div><nav aria-label="Author portal navigation">{authorNav.map(([label, path, icon]) => { const Icon = Icons[icon]; return <NavLink key={path} to={path} end={path === '/dashboard'}><Icon size={17} /><span>{label}</span></NavLink> })}</nav>
      <Link className="portal-back" to="/"><ArrowLeft size={16} /> Back to conference</Link>
    </aside>
    <div className="portal-main"><header className="portal-topbar"><div><span className="eyebrow">Author workspace</span><strong>{current}</strong></div><div className="portal-top-actions"><button type="button" className="icon-button" aria-expanded={notificationsOpen} aria-label="Toggle notifications" onClick={()=>setNotificationsOpen(!notificationsOpen)}><Bell size={18} /><i /></button><span className="portal-avatar">AM</span><span className="portal-user">{mockParticipant.name}<small>DEMO ACCOUNT</small></span><Link aria-label="Sign out" to="/login" className="signout-link"><LogOut size={17} /></Link></div></header>{notificationsOpen&&<div className="portal-notification-popover" role="status"><strong>DEMO NOTIFICATION</strong><span>Conference dates and submission milestones are To Be Announced.</span><Link to="/announcements" onClick={()=>setNotificationsOpen(false)}>View announcements</Link></div>}<div className="portal-notice"><span>DEMO MODE</span> Authentication and author data are simulated for this frontend prototype.</div><main className="portal-content"><Outlet /></main></div>
  </div>
}
