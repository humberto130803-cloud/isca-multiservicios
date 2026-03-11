import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
        >
          {/* Tooltip */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-[#0D1B2A] text-white text-xs font-[Roboto] px-3 py-2 rounded-lg border border-white/10 shadow-lg whitespace-nowrap"
          >
            ¡Escríbenos!
          </motion.div>

          {/* Button */}
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-16 h-16 bg-[#25D366] hover:bg-[#1da851] rounded-full flex items-center justify-center shadow-xl shadow-green-900/40 transition-all duration-300 hover:scale-110 relative"
            aria-label="Contactar por WhatsApp"
          >
            <FaWhatsapp className="text-white text-3xl" />
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
