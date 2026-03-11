import { motion } from 'framer-motion'
import { FaStar, FaGoogle, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Reviews() {
  return (
    <section className="bg-[#0D1B2A] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#E85D04]/20 border border-[#E85D04]/40 text-[#E85D04] px-4 py-1 rounded text-xs font-[Oswald] tracking-widest uppercase mb-4">
            Testimonios
          </div>
          <h2 className="font-[Oswald] font-bold text-white text-4xl md:text-5xl tracking-wide mb-4">
            LO QUE DICEN<br />NUESTROS CLIENTES
          </h2>
          <div className="w-16 h-1 bg-[#E85D04] mx-auto" />
        </motion.div>

        {/* Invite card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-[#1B2A4A]/60 border border-white/10 rounded-2xl p-10 text-center relative overflow-hidden">
            {/* Stars decoration */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
                >
                  <FaStar className="text-[#E85D04] text-3xl" />
                </motion.div>
              ))}
            </div>

            <div className="w-16 h-16 bg-[#4285F4]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaGoogle className="text-[#4285F4] text-3xl" />
            </div>

            <h3 className="font-[Oswald] font-bold text-white text-2xl tracking-wide mb-4">
              ¡Sé el primero en opinar!
            </h3>
            <p className="text-gray-300 font-[Roboto] text-base leading-relaxed mb-8">
              Sé el primero en compartir tu experiencia con Isca Multiservicios.
              ¡Tu opinión nos ayuda a crecer y a servir mejor a nuestra comunidad!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://search.google.com/local/writereview?placeid=ChIJx8UBM_2oyYkRxaHXmpkuTp8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#4285F4] hover:bg-[#3367d6] text-white px-6 py-3 rounded font-[Oswald] font-semibold tracking-wide transition-colors"
              >
                <FaGoogle />
                Dejar reseña en Google
              </a>
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#E85D04]/20 hover:bg-[#E85D04]/30 border border-[#E85D04]/40 text-[#E85D04] px-6 py-3 rounded font-[Oswald] font-semibold tracking-wide transition-colors"
              >
                <FaWhatsapp />
                Compartir experiencia
              </a>
            </div>

            {/* Background accent */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-[#E85D04]/5 rounded-full" />
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-[#E85D04]/5 rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
