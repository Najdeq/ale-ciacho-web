import { useState, useEffect } from 'react'
import logoCupcake from '../assets/logo-cupcake.png'
import './Navbar.css'

const links = [
  { label: 'O mnie', href: '#o-mnie' },
  { label: 'Oferta', href: '#oferta' },
  { label: 'Zaprojektuj tort', href: '#konfigurator' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Cennik', href: '#cennik' },
  { label: 'Kontakt', href: '#kontakt' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner container">
        <a href="#hero" className="navbar-logo">
          <img src={logoCupcake} alt="" className="logo-icon" width="36" height="44" />
          <span className="logo-text">Ale Ciacho</span>
        </a>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#kontakt" className="navbar-cta" onClick={() => setMenuOpen(false)}>
              Zamów
            </a>
          </li>
        </ul>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
