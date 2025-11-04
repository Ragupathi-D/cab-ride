import Image from 'next/image';

export default function DownloadAppSection() {
  return (
    <section className="w-full bg-[#000000] overflow-hidden relative py-8 sm:py-12 md:py-16">
      {/* Decorative curved white lines background */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
          <path d="M0,200 Q300,100 600,200 T1200,200" stroke="white" strokeWidth="1" fill="none" opacity="0.4"/>
          <path d="M0,350 Q400,250 800,350 T1600,350" stroke="white" strokeWidth="1" fill="none" opacity="0.3"/>
          <path d="M0,450 Q350,350 700,450 T1400,450" stroke="white" strokeWidth="1" fill="none" opacity="0.2"/>
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] flex items-start px-4 md:px-10 lg:px-[100px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16 items-start w-full">
          {/* Left side - Text and Download Buttons */}
          <div className="text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 sm:mb-6 md:mb-8" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Download the app
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-6 sm:mb-8 md:mb-10 leading-relaxed" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Have a personal plan at your fingertips no matter where you are with our easy-to-use smartphone app.
            </p>
            
            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              {/* Apple App Store Button */}
              <a
                href="#"
                className="inline-flex items-center justify-start bg-[#1a1a1a] hover:bg-[#2a2a2a] rounded-xl px-4 sm:px-6 py-3 sm:py-4 transition-all duration-200 border border-white/10 hover:border-white/20"
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                <svg className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3 flex-shrink-0" fill="white" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C1.79 15.25 2.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="flex flex-col items-start">
                  <span className="text-xs text-white/70" style={{ fontFamily: 'Manrope, sans-serif' }}>Download on the</span>
                  <span className="text-base font-medium text-white" style={{ fontFamily: 'Manrope, sans-serif' }}>Apple Store</span>
                </div>
              </a>
              
              {/* Google Play Store Button */}
              <a
                href="#"
                className="inline-flex items-center justify-start bg-[#1a1a1a] hover:bg-[#2a2a2a] rounded-xl px-4 sm:px-6 py-3 sm:py-4 transition-all duration-200 border border-white/10 hover:border-white/20"
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                <svg className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3 flex-shrink-0" fill="white" viewBox="0 0 24 24">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <div className="flex flex-col items-start">
                  <span className="text-xs text-white/70" style={{ fontFamily: 'Manrope, sans-serif' }}>Download on the</span>
                  <span className="text-base font-medium text-white" style={{ fontFamily: 'Manrope, sans-serif' }}>Play Store</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right side - iPhone Image */}
          <div className="flex justify-center md:justify-end items-center relative mt-6 md:mt-0">
            <div className="relative max-w-[300px] sm:max-w-[350px] md:max-w-[427px]" >
              <Image
                src="/iPhone13.png"
                alt="Tenride Mobile App"
                width={427}
                height={512}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

