'use client'

import Hero from '@/components/Hero'
import ClientLogos from '@/components/ClientLogos'
import Services from '@/components/Services'
import Statistics from '@/components/Statistics'
import DrivenByInsight from '@/components/DrivenByInsight'
import BusinessGrowth from '@/components/BusinessGrowth'
import CaseStudies from '@/components/CaseStudies'
import FAQs from '@/components/FAQs'
import Testimonials from '@/components/Testimonials'
import Blog from '@/components/Blog'
import CTA from '@/components/CTA'
import ScrollAnimation from '@/components/ScrollAnimation'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ScrollAnimation>
        <ClientLogos />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <Services />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <Statistics />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <DrivenByInsight />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <BusinessGrowth />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <CaseStudies />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <FAQs />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <Testimonials />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <Blog />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <CTA />
      </ScrollAnimation>
    </main>
  )
}

