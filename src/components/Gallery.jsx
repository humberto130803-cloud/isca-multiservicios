import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

const photos = [
  { src: siteConfig.images.gallery1, label: 'Pintura automotriz profesional' },
  { src: siteConfig.images.gallery2, label: 'Reparación de carrocería' },
  { src: siteConfig.images.gallery3, label: 'Acabados de alta calidad' },
  { src: siteConfig.images.about, label: 'Equipos modernos' },
]

export default function Gallery() {
  return (
    <section id="galeria" className="bg-[#111E30] py-24">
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
            Nuestro trabajo
          </div>
          <h2 className="font-[Oswald] font-bold text-white text-4xl md:text-5xl tracking-wide mb-4">
            GALERÍA DE TRABAJOS
          </h2>
          <div className="w-16 h-1 bg-[#E85D04] mx-auto mb-4" />
          <p className="text-gray-400 font-[Roboto] text-lg max-w-xl mx-auto">
            Cada vehículo es una obra de arte. Mira algunos de nuestros trabajos más recientes.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-lg aspect-square"
            >
              <img
                src={photo.src}
                alt={photo.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#0D1B2A]/0 group-hover:bg-[#0D1B2A]/60 transition-all duration-300 flex items-end">
                <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-[Oswald] text-sm tracking-wide">{photo.label}</p>
                </div>
              </div>
              <div className="absolute top-3 right-3 w-2 h-2 bg-[#E85D04] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 font-[Roboto] mb-6">
            ¿Quieres ver más trabajos o discutir tu proyecto?
          </p>
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#E85D04] hover:bg-[#C44D03] text-white px-8 py-4 rounded font-[Oswald] font-semibold text-lg tracking-wide transition-all duration-300 hover:scale-105"
          >
            Envíanos fotos de tu vehículo
          </a>
        </motion.div>
      </div>
    </section>
  )
}
