import Image from "next/image";
import HeroCTA from "@/components/interactive/HeroCTA";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: '#FFFFFF' }}>
      {/* Light Blue Header Section */}
      <div className="py-4 sm:py-5 text-center border-b-2 rounded-b-lg" style={{ backgroundColor: '#389463', borderColor: '#2A6F4A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-white text-sm sm:text-base md:text-lg font-medium">
            Confident communicators get promoted — average speakers get ignored.
          </p>
        </div>
      </div>

      {/* Main Content Area - White Background */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
          {/* Left Column: Image with Yellow Circular Frame */}
          <div className="order-1 lg:order-1 flex flex-col items-center lg:items-start">
            {/* Yellow Circular Frame with Image */}
            <div className="relative mb-3 sm:mb-4">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-56 lg:h-56 rounded-full p-2 shadow-xl" style={{ backgroundColor: '#FFD700' }}>
                <div className="w-full h-full rounded-full overflow-hidden bg-white">
                  <Image
                    src="https://r2cdn.clapingo.com/heroImg.webp"
                    alt="Professional confidently speaking English"
                    width={224}
                    height={224}
                    className="w-full h-full object-cover rounded-full"
                    priority
                    fetchPriority="high"
                    quality={75}
                    sizes="(max-width: 640px) 160px, (max-width: 768px) 192px, 224px"
                  />
                </div>
              </div>
            </div>
            {/* Additional content below image */}
            <div className="text-center lg:text-left max-w-xs mb-4 sm:mb-5">
              <p className="text-sm sm:text-base font-medium mb-1" style={{ color: '#0F172A' }}>
                Join 1M+ professionals
              </p>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: '#64748B' }}>
                who transformed their careers with confident English communication
              </p>
            </div>

            {/* Workshop Details Section */}
            <div className="w-full max-w-md">
              <h2 className="text-lg sm:text-xl font-bold mb-2 text-center lg:text-left" style={{ color: '#0F172A' }}>
                Details
              </h2>
              <div className="w-12 h-1 rounded-full mx-auto lg:mx-0 mb-4" style={{ backgroundColor: '#FFD700' }}></div>
              
              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-5">
                {/* Date Card */}
                <div className="bg-white rounded-lg p-2 sm:p-3 border-2 border-gray-200 hover:border-gray-300 shadow-md hover:shadow-lg transition-all duration-200 flex items-start gap-2">
                  <div className="flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: '#FFD700' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold mb-0.5" style={{ color: '#0F172A' }}>Date</p>
                    <p className="text-xs" style={{ color: '#0F172A' }}>Flexible Schedule</p>
                  </div>
                </div>

                {/* Time Card */}
                <div className="bg-white rounded-lg p-2 sm:p-3 border-2 border-gray-200 hover:border-gray-300 shadow-md hover:shadow-lg transition-all duration-200 flex items-start gap-2">
                  <div className="flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: '#FFD700' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold mb-0.5" style={{ color: '#0F172A' }}>Time</p>
                    <p className="text-xs" style={{ color: '#0F172A' }}>Book Your Slot</p>
                  </div>
                </div>

                {/* Where Card */}
                <div className="bg-white rounded-lg p-2 sm:p-3 border-2 border-gray-200 hover:border-gray-300 shadow-md hover:shadow-lg transition-all duration-200 flex items-start gap-2">
                  <div className="flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: '#FFD700' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold mb-0.5" style={{ color: '#0F172A' }}>Where</p>
                    <p className="text-xs" style={{ color: '#0F172A' }}>Live 1-1 Online</p>
                  </div>
                </div>

                {/* Language Card */}
                <div className="bg-white rounded-lg p-2 sm:p-3 border-2 border-gray-200 hover:border-gray-300 shadow-md hover:shadow-lg transition-all duration-200 flex items-start gap-2">
                  <div className="flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: '#FFD700' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold mb-0.5" style={{ color: '#0F172A' }}>Language</p>
                    <p className="text-xs" style={{ color: '#0F172A' }}>English</p>
                  </div>
                </div>
              </div>

              {/* CTA Button - Moved to left column */}
              <div className="flex justify-center lg:justify-start">
                <HeroCTA />
              </div>
            </div>
          </div>

          {/* Right Column: Title and Content */}
          <div className="order-2 lg:order-2">
            {/* Headline with perfect hierarchy */}
            <div className="mb-5 sm:mb-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-6xl font-bold leading-[1.1] mb-4 sm:mb-5" style={{ color: '#0F172A', letterSpacing: '-0.02em' }}>
                Speak English{" "}
                <span style={{ color: '#46B97C' }}>Confidently.</span>
                <br className="hidden sm:block" />
                <span className="block mt-2 sm:mt-3">Lead Meetings, Impress Clients,</span>
                <span className="block">Grow Faster at Work</span>
                <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-2 sm:mt-3" style={{ color: '#46B97C' }}>
                  & grow your salary by 3X.
                </span>
              </h1>
            </div>

            {/* Subtitle - Clear and compelling */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 lg:mb-10 leading-relaxed" style={{ color: '#64748B', fontWeight: 400 }}>
              Even if you&apos;ve been doing the work for years &ndash; but still feel{" "}
              <span className="font-semibold" style={{ color: '#0F172A' }}>
                underpaid, overlooked, or underestimated
              </span>
            </p>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm" style={{ color: '#94A3B8' }}>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" style={{ color: '#46B97C' }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>1M+ Learners</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" style={{ color: '#46B97C' }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Expert Tutors</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" style={{ color: '#46B97C' }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Live Sessions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

