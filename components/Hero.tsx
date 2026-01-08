'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Container from './Container'

export default function Hero() {
  return (
    <section className="bg-background px-6 sm:px-8 py-12 sm:py-16 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 lg:space-y-8"
          >
            {/* Main Heading */}
            <h3 className="text-4xl sm:text-3xl lg:text-5xl font-normal text-foreground tracking-widest">
              <span className="block mb-2">Driving business growth</span>
              <span className="block">through expert strategy</span>
            </h3> 
            
            {/* Description */}
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
            Unlock your company’s full potential with expert guidance, tailored solutions, and proven results from our seasoned consultants.
            </p>
            
            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-primary text-primary-foreground px-10 py-5 rounded-lg text-base font-medium transition-all"
            >
              See all case studies
            </motion.button>

            {/* Awards and Location Section - Side by Side */}
            <div className="pt-32 lg:pt-52 flex flex-col sm:flex-row gap-8 sm:gap-12 items-start justify-start min-h-[200px] lg:min-h-[250px]">
              {/* Awards Section - Left */}
              <div className="flex-1 flex flex-col justify-center pt-10">
                <p className="text-base lg:text-sm  text-muted-foreground mb-2">Firm of the Year 2025</p>
                <p className="text-xs lg:text-sm text-foreground/80 leading-relaxed">
                  Helping businesses thrive by providing expert guidance in business planning.
                </p>
              </div>  
              
              {/* Location Section - Right */}
              <div className="flex-1 flex flex-col justify-center ">
                <p className="text-xs lg:text-sm text-foreground font-medium mb-3">Based in</p>
                <div className="flex items-start gap-3">
                  <div className="group relative">
                    <div className="relative w-20 h-20 sm:w-20 sm:h-20 rounded-lg overflow-hidden shadow-sm">
                      <Image
                        src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=200&h=200&fit=crop"
                        alt="Dubai"
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 text-xs text-foreground font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      Dubai
                    </p>
                  </div>
                  <div className="group relative">
                    <div className="relative w-20 h-20 sm:w-20 sm:h-20 rounded-lg overflow-hidden shadow-sm">
                      <Image
                        src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=200&h=200&fit=crop"
                        alt="Paris"
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 text-xs text-foreground font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      Paris
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Right Column - Image Grid with grid-flow-col grid-rows-3 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-4 grid-rows-6 gap-4 min-h-[500px] lg:min-h-[650px] auto-rows-fr"
          >
            {/* Main Portrait Image - row-span-6, col-span-2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="relative row-span-6 col-span-2 rounded-xl overflow-hidden shadow-lg"
            >
              <Image
                src="/image-01.jpg"
                alt="Woman working on laptop"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>

            {/* Testimonial Card - col-span-2, row-span-3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-dark text-dark-foreground p-4 lg:p-6 rounded-xl shadow-lg col-span-2 row-span-3 flex flex-col justify-between h-full"
            >
              <p className="text-sm lg:text-base mb-4 leading-relaxed">
                &quot;The consultants helped us shape a sustainable HR strategy that emphasized performance, retention, and employee well-being.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                    alt="Sofia Grant"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-sm">Sofia Grant</p>
                  <p className="text-xs text-muted-foreground">Director of Strategy</p>
                </div>
              </div>
            </motion.div>

            {/* Promotional Card with Laptop Image - col-span-2 row-span-3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="relative rounded-xl overflow-hidden shadow-lg col-span-2 row-span-3 h-full bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200"
            >
              <Image
                src="/hero-image-04.jpg"
                alt="Laptop"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay Text - Centered at top */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-background/50 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md">
                <p className="text-sm font-medium text-foreground text-center whitespace-nowrap">Build a business growth</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

