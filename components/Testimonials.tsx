import Image from 'next/image'
import Container from './Container'

export default function Testimonials() {
  return (
    <section className="bg-background px-6 sm:px-8 py-12 sm:py-16 lg:py-24">
      <Container>
        {/* Header Section */}
        <div className="text-center mb-12">
          <p className="text-sm text-muted-foreground mb-2">Testimonials</p>
          <h2 className="text-4xl sm:text-3xl lg:text-5xl font-medium text-foreground mb-4">
            Proven impact, shared experiences
          </h2>
          <p className="text-base sm:text-lg text-foreground max-w-2xl mx-auto mb-4">
            From startups to enterprises, our clients share how our strategic consulting helped them achieve lasting success.
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-accent text-xl">
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm text-foreground">450+ reviews</span>
          </div>
        </div>
        
        {/* Three Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {/* Left Card - Dark */}
          <div className="bg-dark text-dark-foreground rounded-lg p-6 lg:p-8">
            <div className="mb-6">
              <h3 className="text-xl lg:text-2xl font-bold mb-1">Amanda Lewis</h3>
              <p className="text-sm text-muted-foreground">Director of Strategy</p>
            </div>
            <p className="text-base lg:text-lg text-dark-foreground mb-8 leading-relaxed">
              &quot;Our company was growing fast, but our culture couldn&apos;t keep pace.&quot;
            </p>
            <div className="flex gap-6">
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-dark-foreground mb-1">18%</p>
                <p className="text-xs text-muted-foreground">Reduced costs</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-dark-foreground mb-1">50%</p>
                <p className="text-xs text-muted-foreground">Boosting productivity</p>
              </div>
            </div>
          </div>

          {/* Center - Image with Overlay */}
          <div className="relative h-32 lg:h-[300px] w-full rounded-lg overflow-hidden">
            <Image
              src="/testimonials/Copora - Webflow HTML website template_files/683d2d05561133a4d29c7166_62dda3b974495834a1fcd4ae2318bfb4_Smiling Asian Woman with Soft Background.jpg"
              alt="Testimonial"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            {/* Watch a review button overlay */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <button className="bg-background border-2 border-primary px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-secondary transition-colors">
                <span>Watch a review</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Card - White */}
          <div className="bg-background border border-border rounded-lg p-6 lg:p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src="/testimonials/Copora - Webflow HTML website template_files/683d2d05561133a4d29c7166_62dda3b974495834a1fcd4ae2318bfb4_Smiling Asian Woman with Soft Background.jpg"
                  alt="Amanda Lewis"
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-1">Amanda Lewis</h3>
                <p className="text-sm text-muted-foreground">Director of Strategy</p>
              </div>
            </div>
            <p className="text-base lg:text-lg text-foreground leading-relaxed">
              Within the first three months, we saw a 35% boost in our sales performance and streamlined several underperforming areas of our operation.
            </p>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="bg-secondary px-6 py-4 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-foreground text-center sm:text-left">
            Let&apos;s discuss your business goals — schedule your 20-minute consultation now.
          </p>
          <button className="bg-background border-2 border-primary text-foreground px-6 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors whitespace-nowrap">
            Let&apos;s talk
          </button>
        </div>
      </Container>
    </section>
  )
}

