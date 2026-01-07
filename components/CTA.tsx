import Image from 'next/image'
import Container from './Container'

export default function CTA() {
  return (
    <section className="bg-white px-6 sm:px-8 py-12 sm:py-16 lg:py-24">
      <Container>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6">
          {/* Left Panel - Text Content */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 lg:p-8 w-full lg:w-[550px] h-[350px] flex flex-col justify-between">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-5">
              Let&apos;s build something that moves your business forward
            </h2>
            <div className="flex items-center gap-3">
              <p className="text-sm lg:text-base text-gray-700">Talk to our experts</p>
              {/* Plus icon circle */}
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              {/* Three overlapping profile pictures */}
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gray-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gray-500 border-2 border-white"></div>
              </div>
            </div>
          </div>

          {/* Right Panel - Image with Overlay */}
          <div className="relative w-full lg:w-[550px] h-[350px] rounded-lg overflow-hidden">
            <Image
              src="/testimonials/Copora - Webflow HTML website template_files/683d2d05561133a4d29c7166_62dda3b974495834a1fcd4ae2318bfb4_Smiling Asian Woman with Soft Background.jpg"
              alt="Workspace"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Get started now button overlay */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <button className="bg-white px-6 py-3 rounded-lg text-base font-medium text-black hover:bg-gray-50 transition-colors shadow-lg">
                Get started now
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

