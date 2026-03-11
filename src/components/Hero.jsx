import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone, FaChevronDown } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${siteConfig.images.hero}')` }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B2A]/90 via-[#0D1B2A]/70 to-[#0D1B2A]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A] via-transparent to-[#0D1B2A]/30" />

      {/* Diagonal accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#E85D04]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#E85D04]/20 border border-[#E85D04]/40 text-[#E85D04] px-4 py-2 rounded text-sm font-[Oswald] tracking-widest uppercase mb-6"
          >
            <span className="w-2 h-2 bg-[#E85D04] rounded-full animate-pulse" />
            Disponibles cuando más nos necesitas
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[Oswald] font-bold text-white leading-none mb-6"
            style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}
          >
            TU VEHÍCULO,
            <br />
            <span className="text-[#E85D04]">RESTAURADO</span>
            <br />
            A LA PERFECCIÓN
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-300 font-[Roboto] text-lg md:text-xl mb-8 max-w-xl leading-relaxed"
          >
            Especialistas en planchado de carrocería y pintura automotriz en Panamá.
            Reparamos abolladuras, golpes y daños con acabado profesional garantizado.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white px-8 py-4 rounded font-[Oswald] font-semibold text-lg tracking-wide transition-all duration-300 hover:scale-105 shadow-lg shadow-green-900/30"
            >
              <FaWhatsapp size={22} />
              Escríbenos por WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.business.phone}`}
              className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded font-[Oswald] font-semibold text-lg tracking-wide transition-all duration-300 backdrop-blur-sm"
            >
              <FaPhone size={18} />
              {siteConfig.business.phone}
            </a>
          </motion.div>

          {/* Location tag */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-gray-400 text-sm font-[Roboto] mt-6 flex items-center gap-2"
          >
            <span className="w-4 h-px bg-[#E85D04]" />
            Calle el Laurel, Panamá, Provincia de Panamá
          </motion.p>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
      >
        <span className="text-xs font-[Roboto] tracking-widest uppercase">Explorar</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <FaChevronDown />
        </motion.div>
      </motion.div>
    </section>
  )
}
