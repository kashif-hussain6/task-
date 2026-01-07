'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Container from './Container'
import { services } from '@/lib/data/services'

export default function Services() {
  return (
    <section id="services" className="bg-gray-100 px-8 py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm text-gray-500 mb-2">What we offer</p>
          <h2 className="text-4xl lg:text-5xl font-normal text-gray-800 mb-4">
            Our core consulting services
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-4">
            We provide tailored consulting solutions to help businesses overcome challenges, seize opportunities, and achieve sustainable growth.
          </p>

        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden shadow-sm rounded-lg group"
            >
              <div className="relative h-72 lg:h-[450px] w-full rounded-lg overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </motion.div>
                {/* White overlay with service name at the bottom center */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-3 rounded-lg shadow-sm z-10">
                  <h3 className="text-base font-medium text-black text-center whitespace-nowrap">
                    {service.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

