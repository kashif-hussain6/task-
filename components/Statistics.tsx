import Container from './Container'
import { statistics as stats } from '@/lib/data/statistics'

export default function Statistics() {
  return (
    <section className="bg-white px-8 py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-20">
          {stats.map((stat) => (
            <div key={stat.value} className="text-left">
              {/* Light gray box with title */}
              <div className="bg-gray-100 rounded-lg px-4 py-2 mb-4 inline-block">
                <p className="text-sm text-gray-700 text-center">
                  {stat.title}
                </p>
              </div>
              
              {/* Number and description - side by side for all */}
              <div className="flex items-start gap-4">
                <div className="text-5xl lg:text-[44px] text-black flex-shrink-0 font-medium">
                  {stat.value}
                </div>
                <p className="text-sm font-medium text-gray-500 flex-1 leading-relaxed max-w-[200px]">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Thin gray horizontal line at the bottom */}
        <div className="mt-16 border-t border-gray-200"></div>
      </Container>
    </section>
  )
}

