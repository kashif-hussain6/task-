import Image from 'next/image'
import Container from './Container'

export default function CaseStudies() {
  return (
    <section id="case-studies" className="bg-background px-6 sm:px-8 py-12 sm:py-16 lg:pt-24">
      <Container>
        {/* Header Section */}
        <div className="mb-8">
          <p className="text-sm text-foreground mb-2">Our case studies</p>
          <h2 className="text-4xl sm:text-3xl lg:text-4xl  text-foreground font-inter font-semibold mb-4">
            Featured case study
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
            Explore a selection of our featured case study to see how we&apos;ve helped businesses overcome challenges and reach their full potential.
          </p>
        </div>
        
        {/* Main Image with Overlay */}
        <div className="relative h-64 lg:h-[500px] w-full rounded-lg overflow-hidden shadow-lg mb-12">
          <Image
            src="/CaseStudies/685534f87298b4672c24a73e_case-study-LG-01.webp"
            alt="Smart speaker"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 100vw"
          />
          {/* White overlay at bottom - centered */}
          <div className="absolute bottom-4 left-4 right-4 bg-background px-6 py-5 rounded-md shadow-sm">
            <p className="text-xs text-muted-foreground mb-2 bg-muted px-2 py-1 rounded-lg w-fit">Financial</p>
            <h4 className="text-xl lg:text-2xl font-medium text-foreground">
              Market entry strategy for a fintech startup
            </h4>
          </div>
        </div>
        
        {/* Footer Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-sm text-muted-foreground">Recent case studies</p>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 group border-b-2 border-muted-foreground hover:border-foreground pb-1">
            Let&apos;s work together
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
          </a>
        </div>
      </Container>
    </section>
  )
}

