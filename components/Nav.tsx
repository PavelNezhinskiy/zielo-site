'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: '#about', label: 'O firmie' },
    { href: '#services', label: 'Usługi' },
    { href: '#why', label: 'Dlaczego my' },
    { href: '#process', label: 'Proces' },
    { href: '#contact', label: 'Kontakt' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#61B01F]/10' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
        <Link href="#hero" className="font-serif text-2xl text-[#01315C] tracking-tight">
          ZIE<span className="text-[#61B01F]">LO</span>
        </Link>

        <ul className="hidden md:flex gap-8">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="text-[#5a6e4a] hover:text-[#61B01F] text-sm transition-colors duration-200">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="hidden md:inline-block bg-[#61B01F] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#4f960f] transition-colors duration-200">
          Uzyskaj konsultację
        </a>

        <button
          className="md:hidden p-2 text-[#01315C]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
            }
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#61B01F]/10 px-6 py-4">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="block py-3 text-[#5a6e4a] border-b border-gray-100 last:border-0 hover:text-[#61B01F] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary mt-4 text-center w-full" onClick={() => setMenuOpen(false)}>
            Uzyskaj konsultację
          </a>
        </div>
      )}
    </nav>
  )
}
