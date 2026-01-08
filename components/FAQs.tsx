'use client'

import { useState } from 'react'
import Image from 'next/image'
import Container from './Container'
import { faqs } from '@/lib/data/faqs'

export default function FAQs() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const toggleExpanded = (id: number) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <section className="bg-background px-6 sm:px-8  ">
      <Container>
        <div className="space-y-0">
          {faqs.map((faq, index) => {
            const isExpanded = expandedId === faq.id
            const isLast = index === faqs.length - 1
            
            return (
              <div key={faq.id} className={`border-t border-border ${isLast ? 'border-b' : ''}`}>
                {/* Closed/Header State */}
                <button
                  onClick={() => toggleExpanded(faq.id)}
                  className="w-full py-8 lg:py-10 flex items-center justify-between hover:bg-secondary transition-colors"
                >
                  <div className="flex flex-col items-start gap-2 flex-1">
                    <span className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">
                      {faq.category}
                    </span>
                    <h3 className="text-xl lg:text-2xl font-bold text-foreground text-left">
                      {faq.title}
                    </h3>
                  </div>
                  <span 
                    className={`text-2xl text-foreground ml-4 flex-shrink-0 transition-all duration-700 ease-in-out inline-block ${
                      isExpanded ? '-translate-y-1' : 'translate-y-0'
                    }`}
                  >
                    {isExpanded ? '−' : '+'}
                  </span>
                </button>

                {/* Expanded Content with smooth animation */}
                <div
                  className={`overflow-hidden transition-all duration-700 ease-in-out ${
                    isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="pb-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                      {/* Left Column - Text Content */}
                      <div className="flex flex-col h-full">
                        {/* Description */}
                        <p className="text-base lg:text-lg text-foreground leading-relaxed mb-6">
                          {faq.description}
                        </p>
                        
                        {/* Footer with Stats Bar and Button - At the bottom */}
                        <div className="bg-secondary px-4 py-3 rounded-lg flex items-center justify-between w-full mt-auto transition-all duration-700">
                          <p className="text-sm text-muted-foreground">
                            {faq.stat.label} <span className="font-bold text-foreground">{faq.stat.value}</span>
                          </p>
                          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors whitespace-nowrap ml-4">
                            See detail
                          </button>
                        </div>
                      </div>

                      {/* Right Column - Image */}
                      <div className="relative h-64 lg:h-96 w-full rounded-lg overflow-hidden">
                        <Image
                          src={faq.image}
                          alt={faq.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        {/* Footer Button */}
        <div className="mt-8">
          <button className="w-full bg-primary text-primary-foreground px-8 py-4 rounded-lg text-base font-medium hover:bg-primary-hover transition-colors">
            View all case studies
          </button>
        </div>
      </Container>
    </section>
  )
}

