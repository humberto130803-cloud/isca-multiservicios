import { FaWhatsapp, FaPhone, FaMapMarkerAlt, FaHeart } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  const { business } = siteConfig

  return (
    <footer className="bg-[#060E18] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#E85D04] rounded flex items-center justify-center">
                <span className="font-[Oswald] font-bold text-white text-lg leading-none">IM</span>
              </div>
              <div>
                <div className="font-[Oswald] font-bold text-white text-xl leading-none tracking-wide">
                  ISCA
                </div>
                <div className="text-[10px] text-gray-400 tracking-[0.2em] uppercase leading-none">
                  Multiservicios
                </div>
              </div>
            </div>
            <p className="text-gray-400 font-[Roboto] text-sm leading-relaxed mb-6">
              Tu taller de planchado y pintura automotriz de confianza en Panamá.
              El taller que no cierra cuando más lo necesitas.
            </p>
            <div className="flex gap-3">
              <a
                href={business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#25D366]/20 hover:bg-[#25D366] border border-[#25D366]/30 rounded-lg flex items-center justify-center transition-colors"
              >
                <FaWhatsapp className="text-[#25D366] hover:text-white transition-colors" />
              </a>
              <a
                href={`tel:${business.phone}`}
                className="w-10 h-10 bg-[#E85D04]/20 hover:bg-[#E85D04] border border-[#E85D04]/30 rounded-lg flex items-center justify-center transition-colors"
              >
                <FaPhone className="text-[#E85D04] text-sm" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-[Oswald] font-semibold text-white text-lg tracking-wide mb-6">
              Navegación
            </h3>
            <ul className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-gray-400 hover:text-[#E85D04] font-[Roboto] text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="w-4 h-px bg-[#E85D04]/40 group-hover:w-6 transition-all" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-[Oswald] font-semibold text-white text-lg tracking-wide mb-6">
              Contacto
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#E85D04] mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 font-[Roboto] text-sm">{business.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-[#E85D04] flex-shrink-0 text-sm" />
                <a
                  href={`tel:${business.phone}`}
                  className="text-gray-400 hover:text-[#E85D04] font-[Roboto] text-sm transition-colors"
                >
                  {business.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FaWhatsapp className="text-[#25D366] flex-shrink-0" />
                <a
                  href={business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#25D366] font-[Roboto] text-sm transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 font-[Roboto] text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Isca Multiservicios. Todos los derechos reservados.
          </p>
          <p className="text-gray-500 font-[Roboto] text-xs flex items-center gap-1">
            Desarrollado con <FaHeart className="text-[#E85D04] text-xs" /> por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E85D04] hover:text-[#FF7A2E] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
