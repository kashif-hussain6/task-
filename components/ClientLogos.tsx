'use client'

import { motion } from 'framer-motion'
import Container from './Container'

export default function ClientLogos() {
  const logos = ['ICONIZE', 'Swiss', 'U-Turn', 'ther', 'Manila.', 'OS']
  
  // Duplicate logos for seamless loop
  const duplicatedLogos = [...logos, ...logos, ...logos]
  
  return (
    <section className="bg-gray-100 px-8 py-12">
      <Container>
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-gray-800 text-sm font-medium pt-10 mb-14"
        >
          Companies who rely on our expertise
        </motion.h2>

        {/* Scrolling Logos Marquee */}
        <div className="overflow-hidden relative w-full -mx-8 px-8">
          <div className="flex gap-12 items-center animate-scroll" style={{ width: 'max-content' }}>
            {duplicatedLogos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="flex-shrink-0 text-gray-800 text-2xl sm:text-3xl font-medium whitespace-nowrap px-4"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* Tagline Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 flex justify-center"
        >
          <div className="bg-white  p-1 shadow-sm rounded-full px-2">
            <p className="text-gray-800 text-sm">
              Strategy 🎉 We help businesses grow, adapt, and lead. 🎊 Growth
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
