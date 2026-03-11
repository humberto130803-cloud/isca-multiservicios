import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border border-white/10 rounded-lg overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white/5 hover:bg-white/10 transition-colors"
      >
        <span className="font-[Oswald] font-medium text-white text-lg tracking-wide pr-4">
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0"
        >
          <FaChevronDown className={`${open ? 'text-[#E85D04]' : 'text-gray-400'} transition-colors`} />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 py-4 bg-[#1B2A4A]/40 border-t border-white/10">
              <p className="text-gray-300 font-[Roboto] leading-relaxed">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="bg-[#111E30] py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-[#E85D04]/20 border border-[#E85D04]/40 text-[#E85D04] px-4 py-1 rounded text-xs font-[Oswald] tracking-widest uppercase mb-4">
            Preguntas frecuentes
          </div>
          <h2 className="font-[Oswald] font-bold text-white text-4xl md:text-5xl tracking-wide mb-4">
            ¿TIENES DUDAS?
          </h2>
          <div className="w-16 h-1 bg-[#E85D04] mx-auto mb-4" />
          <p className="text-gray-400 font-[Roboto]">
            Aquí respondemos las preguntas más comunes de nuestros clientes.
          </p>
        </motion.div>

        {/* FAQ items */}
        <div className="flex flex-col gap-3">
          {siteConfig.faq.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>

        {/* More questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12 bg-[#E85D04]/10 border border-[#E85D04]/20 rounded-lg p-6"
        >
          <p className="text-gray-300 font-[Roboto] mb-4">
            ¿Tienes otra pregunta? Escríbenos directamente y te respondemos de inmediato.
          </p>
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#E85D04] hover:text-[#FF7A2E] font-[Oswald] font-semibold tracking-wide transition-colors"
          >
            Preguntar por WhatsApp →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
