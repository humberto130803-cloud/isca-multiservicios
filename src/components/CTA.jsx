import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${siteConfig.images.cta}')` }}
      />
      <div className="absolute inset-0 bg-[#E85D04]/85" />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white"
            style={{
              width: '3px',
              height: '300%',
              left: `${i * 80}px`,
              top: '-50%',
              transform: 'rotate(-20deg)',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block bg-white/20 border border-white/30 text-white px-4 py-1 rounded text-xs font-[Oswald] tracking-widest uppercase mb-6">
            ¡Actúa ahora!
          </div>
          <h2 className="font-[Oswald] font-bold text-white text-4xl md:text-5xl lg:text-6xl tracking-wide mb-6 leading-none">
            ¿TU VEHÍCULO SUFRIÓ<br />UN ACCIDENTE?
          </h2>
          <p className="text-white/90 font-[Roboto] text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            No esperes más. Contáctanos ahora y obtén una evaluación gratuita.
            Disponibles cuando más nos necesitas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 bg-white text-[#E85D04] hover:bg-gray-100 px-8 py-4 rounded font-[Oswald] font-bold text-lg tracking-wide transition-colors shadow-2xl"
            >
              <FaWhatsapp size={22} />
              Escríbenos por WhatsApp
            </motion.a>
            <motion.a
              href={`tel:${siteConfig.business.phone}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 bg-transparent hover:bg-white/20 border-2 border-white text-white px-8 py-4 rounded font-[Oswald] font-bold text-lg tracking-wide transition-colors"
            >
              <FaPhone size={18} />
              Llamar: {siteConfig.business.phone}
            </motion.a>
          </div>

          <p className="text-white/70 font-[Roboto] text-sm mt-8">
            Evaluación gratuita sin compromiso · Calle el Laurel, Panamá
          </p>
        </motion.div>
      </div>
    </section>
  )
}
