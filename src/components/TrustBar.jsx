import { motion } from 'framer-motion'
import { FaAward, FaCar, FaClock, FaThumbsUp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const icons = [FaAward, FaCar, FaClock, FaThumbsUp]

export default function TrustBar() {
  return (
    <section className="bg-[#E85D04] py-12 relative overflow-hidden">
      {/* Diagonal stripe decoration */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white"
            style={{
              width: '2px',
              height: '200%',
              left: `${i * 60}px`,
              top: '-50%',
              transform: 'rotate(15deg)',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {siteConfig.stats.map((stat, i) => {
            const Icon = icons[i]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                  <Icon className="text-white text-2xl" />
                </div>
                <div>
                  <div className="font-[Oswald] font-bold text-white text-4xl leading-none">
                    {stat.value}
                  </div>
                  <div className="text-white/80 font-[Roboto] text-sm mt-1 tracking-wide">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
