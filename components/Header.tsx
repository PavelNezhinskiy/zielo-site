'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '#o-firmie', label: 'O firmie' },
    { href: '#uslugi', label: 'Usługi' },
    { href: '#dlaczego-zielo', label: 'Dlaczego ZIELO' },
    { href: '#proces', label: 'Proces' },
    { href: '#kontakt', label: 'Kontakt' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'header-blur bg-white/90 border-b border-gray-100 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="font-display text-white text-lg leading-none">Z</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-accent rounded-full border-2 border-white" />
            </div>
            <span
              className={`font-display text-xl tracking-wide transition-colors ${
                scrolled ? 'text-secondary' : 'text-white'
              }`}
            >
              ZIELO
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-primary ${
                  scrolled ? 'text-secondary/70' : 'text-white/80'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <a
              href="#kontakt"
              className="btn-primary inline-block px-5 py-2.5 rounded-lg text-sm font-medium"
            >
              Uzyskaj konsultację
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2 rounded-md transition-colors ${
              scrolled ? 'text-secondary' : 'text-white'
            }`}
            aria-label="Menu"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden bg-white border-b border-gray-100 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-secondary/80 font-medium py-1 hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            onClick={() => setMenuOpen(false)}
            className="btn-primary inline-block text-center px-5 py-3 rounded-lg text-sm font-medium mt-2"
          >
            Uzyskaj konsultację
          </a>
        </nav>
      </div>
    </header>
  )
}
