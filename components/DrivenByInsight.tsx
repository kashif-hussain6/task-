'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import Container from './Container'

export default function DrivenByInsight() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlay = () => {
    setIsPlaying(true)
    videoRef.current?.play()
  }

  const handleVideoPlay = () => {
    setIsPlaying(true)
  }

  const handleVideoPause = () => {
    setIsPlaying(false)
  }
  return (
    <section className="bg-background px-6 sm:px-8   pb-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column - Text Content */}
          <div className="flex flex-col h-full">
            <div className="space-y-6 lg:space-y-8">
              {/* Sub-heading */}
              <p className="text-sm text-muted-foreground">About Copora</p>
              
              {/* Main Heading - Two lines */}
              <h2 className="text-4xl sm:text-3xl lg:text-5xl font-normal text-foreground leading-tight">
                <span className="block">Driven by insight.</span>
                <span className="block">Focused on results.</span>
              </h2>
              
              {/* Description */}
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed w-[650px]">
                We provide tailored consulting solutions to help businesses overcome challenges, seize opportunities, and achieve sustainable growth.
              </p>
              
              {/* CTA Button */}
              <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-base font-medium transition-all hover:opacity-90">
                More about us
              </button>
            </div>

            {/* Video Player - At bottom of section */}
            <div className="mt-auto pt-8 lg:pt-12">
              <div className="relative w-48 h-32 rounded-lg overflow-hidden shadow-lg">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  controls
                  playsInline
                  muted
                  loop
                  poster="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop"
                  onPlay={handleVideoPlay}
                  onPause={handleVideoPause}
                  onEnded={handleVideoPause}
                >
                  <source src="https://copora-wbs.webflow.io/#" type="video/mp4" />
                  <source src="https://copora-wbs.webflow.io/#" type="video/webm" />
                  Your browser does not support the video tag.
                </video>
                {/* Overlay with Play reel text - hidden when video is playing */}
                {!isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <button
                      onClick={handlePlay}
                      className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                        <p className="text-white text-sm font-medium">Play reel</p>
                      </div>
                      {/* Play icon */}
                      <svg
                        className="w-8 h-8 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  </div>
                )}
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

