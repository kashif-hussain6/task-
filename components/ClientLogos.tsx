'use client'

import { motion } from 'framer-motion'
import Container from './Container'

export default function ClientLogos() {
  const logos = ['ICONIZE', 'Swiss', 'U-Turn', 'ther', 'Manila.', 'OS']
  
  // Duplicate logos for seamless loop
  const duplicatedLogos = [...logos, ...logos, ...logos]
  
  return (
    <section className="bg-secondary px-8 py-12">
      <Container>
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-muted-foreground text-base font-medium pt-10 mb-14"
        >
          Companies who rely on our expertise
        </motion.h2>

        {/* Scrolling Logos Marquee */}
        <div className="max-w-4xl mx-auto">
          <div className="overflow-hidden relative w-full px-8 sm:px-12 lg:px-16">
            {/* Left fade gradient */}
            <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 lg:w-32 bg-gradient-to-r from-secondary to-transparent z-10 pointer-events-none"></div>
            {/* Right fade gradient */}
            <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 lg:w-32 bg-gradient-to-l from-secondary to-transparent z-10 pointer-events-none"></div>
            
            <div className="flex gap-12 items-center animate-scroll" style={{ width: 'max-content' }}>
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`${logo}-${index}`}
                  className="flex-shrink-0 text-foreground text-2xl sm:text-3xl font-medium whitespace-nowrap px-4"
                >
                  {logo}
                </div>
              ))}
            </div>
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
          <div className="bg-background  p-1 shadow-sm rounded-full px-2">
            <p className="text-foreground text-sm">
              Strategy 🎉 We help businesses grow, adapt, and lead. 🎊 Growth
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
