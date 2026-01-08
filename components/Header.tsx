'use client'

import { motion } from 'framer-motion'
import Container from './Container'
import { navigationLinks } from '@/lib/data/navigation'
import { SITE_CONFIG } from '@/lib/constants'

export default function Header() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // If it's a hash link (starts with #)
    if (href.startsWith('#')) {
      e.preventDefault()
      const targetId = href.substring(1)
      const element = document.getElementById(targetId)
      
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }
    }
    // If it's home link (/), let it navigate normally
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-background px-8 py-6 relative"
    >
      <Container className="flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 z-10"
        >
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <div className="w-4 h-4 bg-primary-foreground rounded-sm"></div>
          </div>
          <span className="text-2xl font-bold text-foreground">{SITE_CONFIG.name}</span>
        </motion.div>

        {/* Centered Navigation */}
        <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
          {navigationLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-foreground hover:text-muted-foreground transition-all flex items-center gap-1 group ${
                index === 0 
                  ? 'border-b-2 border-primary pb-1' 
                  : 'hover:border-b-2 hover:border-primary hover:pb-1'
              }`}
            >
              {link.label}
              <span className={`inline-block transition-opacity ${
                index === 0 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`}>
                <svg 
                  width="10" 
                  height="10" 
                  viewBox="0 0 12 12" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="inline-block"
                >
                  <path 
                    d="M2 10L10 2M10 2H4M10 2V8" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          ))}
        </nav>

        {/* Right side - Phone and CTA */}
        <div className="flex items-center gap-4 lg:gap-6 z-10">
          <span className="text-foreground text-sm lg:text-base">{SITE_CONFIG.phoneDisplay}</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-primary-foreground px-4 lg:px-6 py-2 rounded-lg text-sm lg:text-base whitespace-nowrap"
          >
            Contact now
          </motion.button>
        </div>
      </Container>
    </motion.header>
  )
}

