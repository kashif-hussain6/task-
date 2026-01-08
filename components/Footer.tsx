import Image from 'next/image'
import Container from './Container'
import {
  footerPages,
  footerSecondaryPages,
  footerUtility,
  footerSecondaryUtility,
} from '@/lib/data/navigation'
import { SITE_CONFIG } from '@/lib/constants'

const recentWorks = [
  '/CaseStudies/685534f87298b4672c24a73e_case-study-LG-01.webp',
  '/faqs/68553509f8f48051c432cf08_case-study-LG-02.webp',
  '/CaseStudies/685534f87298b4672c24a73e_case-study-LG-01.webp',
  '/faqs/68553509f8f48051c432cf08_case-study-LG-02.webp',
]

export default function Footer() {
  return (
    <footer className="bg-dark text-dark-foreground px-6 sm:px-8 py-12 sm:py-16 lg:py-20">
      <Container>
        {/* Main Footer Content - Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Logo and Contact Information - Left */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-background rounded flex items-center justify-center">
                <div className="w-4 h-4 bg-dark rounded-sm"></div>
              </div>
              <span className="text-xl font-bold">{SITE_CONFIG.name}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-3">{SITE_CONFIG.tagline}</p>
            <p className="text-sm text-dark-foreground mb-1">{SITE_CONFIG.email}</p>
            <p className="text-sm text-dark-foreground">{SITE_CONFIG.phone}</p>
          </div>

          {/* Pages Section - Middle Left */}
          <div className="flex gap-8">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-4">Pages</h3>
              <nav className="flex flex-col gap-3">
                {footerPages.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-dark-foreground hover:text-muted-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="pt-7">
              <nav className="flex flex-col gap-3">
                {footerSecondaryPages.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-dark-foreground hover:text-muted-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Utility Section - Middle Right */}
          <div className="flex gap-8">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-4">Utility</h3>
              <nav className="flex flex-col gap-3">
                {footerUtility.map((link) => (
                  <a
                    key={link.href}
                    
                    href={link.href}
                    className="text-sm text-dark-foreground hover:text-muted-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="pt-7">
              <nav className="flex flex-col gap-3">
                {footerSecondaryUtility.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-dark-foreground hover:text-muted-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Recent Works - Right */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-4">Recent works</h3>
            <div className="grid grid-cols-2 gap-3">
              {recentWorks.map((image, index) => (
                <div key={index} className="relative h-24 w-full rounded-lg overflow-hidden">
                  <Image
                    src={image}
                    alt={`Recent work ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-12">
          <h3 className="text-xl font-bold">Stay informed.</h3>
          <div className="flex gap-2 w-full lg:w-auto lg:flex-1 lg:max-w-md">
            <input
              type="email"
              placeholder="Enter email address"
              className="flex-1 bg-dark-hover text-dark-foreground px-4 py-3 rounded-lg border border-border-dark focus:outline-none focus:border-border-dark text-sm"
            />
            <button className="w-12 h-12 bg-dark-hover hover:bg-dark rounded-lg flex items-center justify-center transition-colors flex-shrink-0">
              <svg className="w-5 h-5 text-dark-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="border-t border-dark-hover pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Social Media Icons */}
          <div className="flex items-center gap-3">
            <a href="#" className="w-10 h-10 bg-dark-hover rounded-lg flex items-center justify-center text-dark-foreground hover:bg-dark transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="#" className="w-10 h-10 bg-dark-hover rounded-lg flex items-center justify-center text-dark-foreground hover:bg-dark transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.23 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="w-10 h-10 bg-dark-hover rounded-lg flex items-center justify-center text-dark-foreground hover:bg-dark transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>

          {/* Attribution */}
          <p className="text-sm text-muted-foreground">
            Designed by <a href="#" className="underline hover:text-dark-foreground transition-colors">Webestica</a>, Powered by <a href="#" className="underline hover:text-dark-foreground transition-colors">Webflow</a>
          </p>
        </div>
      </Container>
    </footer>
  )
}

