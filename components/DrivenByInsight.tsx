import Image from 'next/image'
import Container from './Container'

export default function DrivenByInsight() {
  return (
    <section className="bg-white px-6 sm:px-8 py-12 sm:py-16 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column - Text Content */}
          <div className="flex flex-col h-full">
            <div className="space-y-6 lg:space-y-8">
              {/* Sub-heading */}
              <p className="text-sm text-gray-500">About Copora</p>
              
              {/* Main Heading - Two lines */}
              <h2 className="text-4xl sm:text-3xl lg:text-5xl font-bold text-gray-800 leading-tight">
                <span className="block">Driven by insight.</span>
                <span className="block">Focused on results.</span>
              </h2>
              
              {/* Description */}
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                We provide tailored consulting solutions to help businesses overcome challenges, seize opportunities, and achieve sustainable growth.
              </p>
              
              {/* CTA Button */}
              <button className="bg-black text-white px-8 py-4 rounded-lg text-base font-medium transition-all hover:opacity-90">
                More about us
              </button>
            </div>

            {/* Video Thumbnail - At bottom of section */}
            <div className="mt-auto pt-8 lg:pt-12">
              <div className="relative w-48 h-32 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop"
                  alt="Video thumbnail"
                  fill
                  className="object-cover brightness-75"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-white text-sm font-medium">Play reel</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Image */}
          <div className="relative h-96 lg:h-[600px] w-full rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/DrivenByInsight/683402267e12e0bbfdb7f14c_a5bbe35d323660fa5848dc7f66f36921_about-image.jpg"
              alt="Woman working on laptop"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}

