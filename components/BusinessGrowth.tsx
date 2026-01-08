'use client'

import { useState } from 'react'
import Image from 'next/image'
import Container from './Container'
import { steps } from '@/lib/data/businessGrowth'

export default function BusinessGrowth() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="bg-primary px-6 sm:px-8 py-12 sm:py-16 lg:py-24">
      <Container>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-center">
          {/* Left Column - Image */}
          <div className="relative h-96 lg:h-[550px] w-full max-w-md rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/BusinessGrowth/work-step-01.jpg"
              alt="Office desk setup"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* White overlay at bottom */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-background px-4 py-3 rounded-lg shadow-sm">
              <p className="text-xs sm:text-sm text-foreground text-center whitespace-nowrap">
                Want to know what&apos;s possible?{' '}
                <span className="underline cursor-pointer font-medium text-blue-600">Get in touch now</span>
              </p>
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="space-y-6 lg:space-y-8">
            {/* Sub-heading */}
            <p className="text-sm text-muted-foreground ">How we work</p>
            
            {/* Main Heading */}
            <h2 className="text-4xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground leading-tight ">
              Smart steps to business growth
            </h2>
            
            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed">
              We follow a strategic four-step approach designed to drive measurable results. From deep discovery to ongoing optimization, every step is focused on moving your business forward with clarity, efficiency, and impact.
            </p>
            
            {/* Steps Navigation - Horizontal with spacing */}
            <div className="pt-6 lg:pt-28">
              <div className="flex flex-wrap gap-8 lg:gap-20 w-full">
                {steps.map((step, index) => (
                  <button
                    key={step.title}
                    onClick={() => setActiveStep(index)}
                    className={`text-base font-medium transition-colors pb-0 ${
                      activeStep === index
                        ? 'text-primary-foreground border-b-2 border-primary-foreground'
                        : 'text-muted-foreground hover:text-primary-foreground'
                    }`}
                  >
                    {activeStep === index && '• '}
                    {step.title}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Horizontal line after steps */}
            <div className="border-t border-border-dark -mt-0.5 w-full"></div>
            
            {/* Active Step Description */}
            <p className="text-base text-muted-foreground leading-relaxed ">
              {steps[activeStep].description}
            </p>
          </div>
        </div>
        </div>
      </Container>
    </section>
  )
}

