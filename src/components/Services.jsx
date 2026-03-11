import { motion } from 'framer-motion'
import {
  FaCar, FaPaintBrush, FaTools, FaLayerGroup, FaStar, FaClock,
} from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = { FaCar, FaPaintBrush, FaTools, FaLayerGroup, FaStar, FaClock }

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${siteConfig.images.services}')` }}
      />
      <div className="absolute inset-0 bg-[#0D1B2A]/92" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#E85D04]/20 border border-[#E85D04]/40 text-[#E85D04] px-4 py-1 rounded text-xs font-[Oswald] tracking-widest uppercase mb-4">
            Lo que hacemos
          </div>
          <h2 className="font-[Oswald] font-bold text-white text-4xl md:text-5xl lg:text-6xl tracking-wide mb-4">
            NUESTROS SERVICIOS
          </h2>
          <div className="w-16 h-1 bg-[#E85D04] mx-auto mb-4" />
          <p className="text-gray-400 font-[Roboto] text-lg max-w-2xl mx-auto">
            Ofrecemos soluciones integrales para la reparación y embellecimiento de tu vehículo,
            con la calidad y el profesionalismo que mereces.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white/5 hover:bg-[#E85D04]/10 border border-white/10 hover:border-[#E85D04]/40 rounded-lg p-6 transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 bg-[#E85D04]/20 group-hover:bg-[#E85D04] rounded-lg flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon className="text-[#E85D04] group-hover:text-white text-xl transition-colors duration-300" />
                </div>
                <h3 className="font-[Oswald] font-semibold text-white text-xl tracking-wide mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-400 font-[Roboto] text-sm leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-4 w-8 h-0.5 bg-[#E85D04]/40 group-hover:w-full transition-all duration-500" />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#E85D04] hover:bg-[#C44D03] text-white px-8 py-4 rounded font-[Oswald] font-semibold text-lg tracking-wide transition-all duration-300 hover:scale-105"
          >
            Solicitar evaluación gratuita
          </a>
        </motion.div>
      </div>
    </section>
  )
}
