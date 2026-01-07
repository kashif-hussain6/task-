import Image from 'next/image'
import Container from './Container'

export default function CaseStudies() {
  return (
    <section id="case-studies" className="bg-white px-6 sm:px-8 py-12 sm:py-16 lg:py-24">
      <Container>
        {/* Header Section */}
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-2">Our case studies</p>
          <h2 className="text-4xl sm:text-3xl lg:text-5xl font-bold text-black mb-4">
            Featured case study
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl">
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
          {/* White overlay at bottom - full width */}
          <div className="absolute bottom-0 left-0 right-0 bg-white px-6 py-5 rounded-b-lg shadow-sm">
            <p className="text-xs text-gray-500 mb-2">Financial</p>
            <h4 className="text-xl lg:text-2xl font-bold text-black">
              Market entry strategy for a fintech startup
            </h4>
          </div>
        </div>
        
        {/* Footer Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-sm text-gray-500">Recent case studies</p>
          <a href="#" className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-2">
            Let&apos;s work together
            <span className="text-lg">→</span>
          </a>
        </div>
      </Container>
    </section>
  )
}

