import Image from 'next/image'
import Container from './Container'
import { blogPosts } from '@/lib/data/blog'

export default function Blog() {
  return (
    <section id="blog" className="bg-gray-100 px-6 sm:px-8 py-12 sm:py-16 lg:py-24">
      <Container>
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <p className="text-sm text-gray-500 mb-2">Our blog</p>
            <h2 className="text-4xl sm:text-3xl lg:text-5xl font-bold text-black mb-4">
              Insights & Ideas
            </h2>
            <p className="text-base sm:text-lg text-gray-700 max-w-2xl">
              Our blog delivers fresh perspectives on business growth, innovation, leadership, and operational efficiency.
            </p>
          </div>
          <button className="bg-gray-900 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors whitespace-nowrap">
            See all blog
          </button>
        </div>
        
        {/* Blog Posts Grid - 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((post) => (
            <div
              key={post.title}
              className="bg-white rounded-lg overflow-hidden shadow-sm"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image on Left */}
                <div className="p-3 flex-shrink-0">
                  <div className="relative w-full sm:w-36 h-28 sm:h-32 rounded-lg overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 160px"
                    />
                  </div>
                </div>
                
                {/* Content on Right */}
                <div className="p-3 sm:p-4 flex flex-col justify-between flex-1 relative">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-xs text-gray-600">{post.date}</span>
                    </div>
                    <h3 className="text-base lg:text-lg font-bold text-black mb-2">
                      {post.title}
                    </h3>
                  </div>
                  
                  {/* Arrow Icon - Diagonal Up Right - Positioned on the right */}
                  <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4">
                    <svg 
                      className="w-3 h-3 text-gray-700" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2.5} 
                        d="M4 20L20 4M20 4H10M20 4V14" 
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

