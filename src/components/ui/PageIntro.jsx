import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageIntro({ eyebrow, title, lead, crumbs = [] }) {
  return <header className="page-intro">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link>{crumbs.map((crumb, i) => <span key={`${crumb}-${i}`}><ChevronRight size={13} />{i === crumbs.length - 1 ? <span aria-current="page">{crumb}</span> : <span>{crumb}</span>}</span>)}</nav>
    <div className="page-intro-grid"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1></div><p>{lead}</p></div>
  </header>
}
