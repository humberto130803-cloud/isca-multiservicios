import { motion } from 'framer-motion'
import { FaCheckCircle, FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const features = [
  'Técnicos especializados con años de experiencia',
  'Materiales y pinturas de primera calidad',
  'Equipos de última tecnología',
  'Atención personalizada para cada cliente',
  'Evaluación gratuita sin compromiso',
  'Disponibilidad extendida para emergencias',
]

export default function About() {
  return (
    <section id="nosotros" className="bg-[#0D1B2A] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-lg overflow-hidden">
              <img
                src="/workshop.jpg"
                alt="Taller Isca Multiservicios"
                className="w-full h-96 object-cover"
                onError={(e) => {
                  e.currentTarget.src = siteConfig.images.about
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/60 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#E85D04] text-white p-6 rounded-lg shadow-2xl shadow-orange-900/50">
              <div className="font-[Oswald] font-bold text-5xl leading-none">15+</div>
              <div className="font-[Roboto] text-sm text-white/80 mt-1">Años de<br />experiencia</div>
            </div>

            {/* Accent corner */}
            <div className="absolute -top-3 -left-3 w-16 h-16 border-t-4 border-l-4 border-[#E85D04] rounded-tl-lg" />
            <div className="absolute -bottom-3 -right-3 mt-12 mr-12 w-16 h-16 border-b-4 border-r-4 border-[#E85D04] rounded-br-lg" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="pt-8 lg:pt-0"
          >
            <div className="inline-block bg-[#E85D04]/20 border border-[#E85D04]/40 text-[#E85D04] px-4 py-1 rounded text-xs font-[Oswald] tracking-widest uppercase mb-4">
              Quiénes somos
            </div>
            <h2 className="font-[Oswald] font-bold text-white text-4xl md:text-5xl tracking-wide mb-6 leading-none">
              EL TALLER QUE NO<br />
              <span className="text-[#E85D04]">CIERRA CUANDO</span><br />
              MÁS LO NECESITAS
            </h2>
            <p className="text-gray-300 font-[Roboto] text-base leading-relaxed mb-6">
              En Isca Multiservicios nos especializamos en devolver a tu vehículo su mejor aspecto.
              Ubicados en Calle el Laurel, Panamá, contamos con el equipo y la experiencia para
              manejar desde abolladuras menores hasta reparaciones completas de carrocería.
            </p>
            <p className="text-gray-400 font-[Roboto] text-base leading-relaxed mb-8">
              Nuestra prioridad es la satisfacción del cliente. Trabajamos con materiales de primera
              calidad y técnicas actualizadas para garantizar acabados impecables que duran.
            </p>

            {/* Feature list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <FaCheckCircle className="text-[#E85D04] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300 font-[Roboto] text-sm">{f}</span>
                </motion.div>
              ))}
            </div>

            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white px-6 py-3 rounded font-[Oswald] font-semibold tracking-wide transition-all duration-300 hover:scale-105"
            >
              <FaWhatsapp size={20} />
              Escríbenos ahora
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
