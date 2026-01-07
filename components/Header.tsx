'use client'

import { motion } from 'framer-motion'
import Container from './Container'
import { navigationLinks } from '@/lib/data/navigation'
import { SITE_CONFIG } from '@/lib/constants'

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white px-8 py-6 relative"
    >
      <Container className="flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 z-10"
        >
          <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <span className="text-2xl font-bold text-black">{SITE_CONFIG.name}</span>
        </motion.div>

        {/* Centered Navigation */}
        <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
          {navigationLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-black hover:text-gray-600 transition-colors ${
                index === 0 ? 'border-b-2 border-black pb-1' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side - Phone and CTA */}
        <div className="flex items-center gap-4 lg:gap-6 z-10">
          <span className="text-black text-sm lg:text-base">{SITE_CONFIG.phoneDisplay}</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-black text-white px-4 lg:px-6 py-2 rounded-lg text-sm lg:text-base whitespace-nowrap"
          >
            Contact now
          </motion.button>
        </div>
      </Container>
    </motion.header>
  )
}

