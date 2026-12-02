import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu, X, ArrowUpRight, Leaf, BookOpen, PawPrint, Droplets } from 'lucide-react'
import { useState } from 'react'
import { organisation } from './content'

export function Header() {
  const [open, setOpen] = useState(false)
  const links = [['About', '/about'], ['Our Missions', '/missions'], ['Gaushala', '/gaushala'], ['Transparency', '/transparency'], ['Get Involved', '/get-involved']]
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark"><Leaf size={23}/></span>
        <span><b>Nayi Soch Ki Nayi Udaan</b><small>FOUNDATION</small></span>
      </Link>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <Link className="btn btn-small" to="/donate" onClick={() => setOpen(false)}><Heart size={16}/> Donate</Link>
      </nav>
    </div>
  </header>
}

export function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Link to="/" className="brand brand-light"><span className="brand-mark"><Leaf/></span><span><b>Nayi Soch Ki Nayi Udaan</b><small>FOUNDATION</small></span></Link><p className="footer-copy">A New Thought. A Better Tomorrow. Working towards education, cleaner rivers and compassionate animal care.</p></div>
      <div><h4>Explore</h4><Link to="/about">About Us</Link><Link to="/missions">Our Missions</Link><Link to="/transparency">Transparency</Link><Link to="/get-involved">Get Involved</Link></div>
      <div><h4>Support</h4><Link to="/donate">Donate</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div>
      <div><h4>Registered Office</h4><p>{organisation.registeredOffice}</p><p className="muted-light">Registration No. 652 of 2025</p></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} {organisation.name}. All rights reserved.</span><span>Built around transparency, dignity and service.</span></div>
  </footer>
}

export function PageIntro({ eyebrow, title, description }) {
  return <section className="page-intro"><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></section>
}

export function SectionTitle({ eyebrow, title, text, centered=false }) {
  return <div className={centered ? 'section-title centered' : 'section-title'}>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{text && <p>{text}</p>}</div>
}

export function MissionIcon({ slug }) {
  if (slug === 'education') return <BookOpen/>
  if (slug === 'river-cleanliness') return <Droplets/>
  return <PawPrint/>
}
