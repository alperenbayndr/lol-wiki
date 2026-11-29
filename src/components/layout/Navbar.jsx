import { useState } from 'react'
import { Link, NavLink } from 'react-router'

const links = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/champions', label: 'Şampiyonlar' },
  { to: '/items', label: 'Eşyalar' },
  { to: '/runes', label: 'Rünler' },
  { to: '/compare', label: 'Karşılaştır' },
]

export default function Navbar() {
  // mobilde menu butonla acilip kapaniyor
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="border-b border-gold-500 bg-dark-900">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-gold-300">
          LoLpedia
        </Link>

        <button
          className="rounded border border-gold-500 px-3 py-1 text-gold-300 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Kapat' : 'Menü'}
        </button>

        <ul className={`${menuOpen ? 'block' : 'hidden'} w-full pt-2 md:flex md:w-auto md:gap-2 md:pt-0`}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 font-semibold ${isActive ? 'text-gold-300' : 'text-gold-100/70 hover:text-gold-100'}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
