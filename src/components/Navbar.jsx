import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0D1B2A]/95 backdrop-blur-md shadow-xl' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#E85D04] rounded flex items-center justify-center">
              <span className="font-[Oswald] font-bold text-white text-lg leading-none">IM</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-[Oswald] font-bold text-white text-lg leading-none tracking-wide">
                ISCA
              </div>
              <div className="text-[10px] text-gray-400 tracking-[0.2em] uppercase leading-none">
                Multiservicios
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-gray-300 hover:text-[#E85D04] transition-colors font-[Roboto] text-sm tracking-wide uppercase"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA button */}
          <a
            href={`tel:${siteConfig.business.phone}`}
            className="hidden md:flex items-center gap-2 bg-[#E85D04] hover:bg-[#C44D03] text-white px-4 py-2 rounded transition-colors font-[Oswald] font-semibold tracking-wide text-sm"
          >
            <FaPhone className="text-xs" />
            {siteConfig.business.phone}
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2"
            aria-label="Menú"
          >
            {open ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0D1B2A]/98 border-t border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-gray-300 hover:text-[#E85D04] transition-colors font-[Oswald] text-lg tracking-wide uppercase"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`tel:${siteConfig.business.phone}`}
                className="flex items-center justify-center gap-2 bg-[#E85D04] text-white px-4 py-3 rounded font-[Oswald] font-semibold tracking-wide mt-2"
              >
                <FaPhone />
                Llamar ahora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
