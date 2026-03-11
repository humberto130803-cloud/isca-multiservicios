import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  const { business } = siteConfig

  return (
    <section id="contacto" className="bg-[#0D1B2A] py-24">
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
            Encuéntranos
          </div>
          <h2 className="font-[Oswald] font-bold text-white text-4xl md:text-5xl tracking-wide mb-4">
            UBICACIÓN Y CONTACTO
          </h2>
          <div className="w-16 h-1 bg-[#E85D04] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
          >
            {/* Address */}
            <div className="bg-[#1B2A4A]/60 border border-white/10 rounded-lg p-6 flex gap-4">
              <div className="w-12 h-12 bg-[#E85D04]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="text-[#E85D04] text-xl" />
              </div>
              <div>
                <h3 className="font-[Oswald] font-semibold text-white text-lg tracking-wide mb-1">
                  Dirección
                </h3>
                <p className="text-gray-300 font-[Roboto] text-sm">{business.address}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-[#1B2A4A]/60 border border-white/10 rounded-lg p-6 flex gap-4">
              <div className="w-12 h-12 bg-[#E85D04]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaPhone className="text-[#E85D04] text-xl" />
              </div>
              <div>
                <h3 className="font-[Oswald] font-semibold text-white text-lg tracking-wide mb-1">
                  Teléfono
                </h3>
                <a
                  href={`tel:${business.phone}`}
                  className="text-[#E85D04] hover:text-[#FF7A2E] font-[Roboto] font-medium text-lg transition-colors"
                >
                  {business.phone}
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-[#1B2A4A]/60 border border-white/10 rounded-lg p-6 flex gap-4">
              <div className="w-12 h-12 bg-[#25D366]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaWhatsapp className="text-[#25D366] text-xl" />
              </div>
              <div>
                <h3 className="font-[Oswald] font-semibold text-white text-lg tracking-wide mb-1">
                  WhatsApp
                </h3>
                <a
                  href={business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:text-[#1da851] font-[Roboto] font-medium transition-colors"
                >
                  Escribir por WhatsApp
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#1B2A4A]/60 border border-white/10 rounded-lg p-6">
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 bg-[#E85D04]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FaClock className="text-[#E85D04] text-xl" />
                </div>
                <div>
                  <h3 className="font-[Oswald] font-semibold text-white text-lg tracking-wide">
                    Horario
                  </h3>
                  <p className="text-gray-400 text-xs font-[Roboto]">Horario a confirmar con el taller</p>
                </div>
              </div>
              <div className="space-y-2">
                {business.hours.map((h, i) => (
                  <div key={i} className="flex justify-between items-center py-1 border-b border-white/5 last:border-0">
                    <span className="text-gray-400 font-[Roboto] text-sm">{h.day}</span>
                    <span className={`font-[Roboto] text-sm font-medium ${
                      h.time === 'Abierto las 24 horas' ? 'text-[#25D366]' : 'text-gray-300'
                    }`}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-lg overflow-hidden border border-white/10 h-full min-h-96"
          >
            <iframe
              title="Isca Multiservicios — Ubicación"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125422.62453001487!2d-79.61715!3d8.9943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8fd33b1c5c7%3A0x9f4e4a99d2b7a1c5!2sCalle%20el%20Laurel%2C%20Panam%C3%A1!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
