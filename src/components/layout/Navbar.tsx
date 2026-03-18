// ─────────────────────────────────────────────
//  Navbar — con scroll effect y menú móvil
// ─────────────────────────────────────────────

import { useState, useEffect } from 'react'
import { useSiteConfig } from '@/hooks/useSiteConfig'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

export const Navbar = () => {
  const { company, nav, whatsappUrl } = useSiteConfig()
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 px-6 md:px-12 ${
        scrolled
          ? 'py-3 bg-charcoal/95 backdrop-blur-md shadow-lg'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <a href="#inicio" className="font-display text-2xl tracking-widest text-white font-light">
          {company.name.replace('Brillas', '')}
          <span className="font-semibold italic">Brillas</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 text-xs tracking-[0.15em] uppercase">
          {nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-white/80 hover:text-amber-300 transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <div className="hidden md:block">
          <WhatsAppButton url={whatsappUrl} variant="ghost" label="WhatsApp" />
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden text-white p-2"
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col items-center gap-5 py-6 bg-charcoal/95 backdrop-blur-md mt-2">
          {nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="text-white/80 hover:text-amber-300 text-xs tracking-[0.2em] uppercase transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <WhatsAppButton url={whatsappUrl} variant="primary" label="WhatsApp" />
          </li>
        </ul>
      </div>
    </nav>
  )
}
