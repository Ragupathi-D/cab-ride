'use client';

import { useState } from 'react';

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Same testimonial for all three slides as requested
  const testimonials = [
    {
      id: 1,
      name: 'Murali Amaragani',
      date: 'Jun 24, 2025',
      rating: 4.2,
      text: "I recently booked a South India tour package with Tenride Tours covering Ooty, Coonoor, Wayanad, and Mysore, and I must say, it was one of the best travel experiences we've had!\n\nFrom the very beginning, the team was professional, responsive, and attentive to our... Read more",
    },
    {
      id: 2,
      name: 'Murali Amaragani',
      date: 'Jun 24, 2025',
      rating: 4.2,
      text: "I recently booked a South India tour package with Tenride Tours covering Ooty, Coonoor, Wayanad, and Mysore, and I must say, it was one of the best travel experiences we've had!\n\nFrom the very beginning, the team was professional, responsive, and attentive to our... Read more",
    },
    {
      id: 3,
      name: 'Murali Amaragani',
      date: 'Jun 24, 2025',
      rating: 4.2,
      text: "I recently booked a South India tour package with Tenride Tours covering Ooty, Coonoor, Wayanad, and Mysore, and I must say, it was one of the best travel experiences we've had!\n\nFrom the very beginning, the team was professional, responsive, and attentive to our... Read more",
    },
  ];

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="w-full bg-[#F4F5FB] py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 md:px-10 lg:px-[100px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-[15px] items-start w-full">
          {/* Left Column - Title, Description, and Review Ratings */}
          <div className="text-[#181A1F]">
            <h2 
              className="font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6" 
              style={{ 
                fontFamily: 'Manrope, sans-serif',
                lineHeight: '100%',
                letterSpacing: '0%',
                fontWeight: 600,
                color: '#181A1F',
              }}
            >
              What our customers are saying us?
            </h2>
            
            <p 
              className="text-sm sm:text-base mb-6 sm:mb-8" 
              style={{ 
                fontFamily: 'Manrope, sans-serif',
                lineHeight: '26px',
                letterSpacing: '0%',
                fontWeight: 500,
                color: '#181A1F',
              }}
            >
              Testimonials from our satisfied customers speak volumes about their experiences with us. They've shared stories of how our products or services have positively impacted their lives or businesses.
            </p>

            {/* Review Ratings - Side by Side */}
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Google Reviews */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  {/* Google G Logo */}
                  <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full">
                    <svg width="20" height="20" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </div>
                  <span 
                    className="font-semibold text-[#181A1F]" 
                    style={{ 
                      fontFamily: 'Manrope, sans-serif',
                      fontSize: '24px',
                      fontWeight: 600
                    }}
                  >
                    4.5
                  </span>
                </div>
                <p 
                  className="text-[#181A1F]" 
                  style={{ 
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '14px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    fontWeight: 600,
                    verticalAlign: 'middle'
                  }}
                >
                  Based on 1,323 reviews
                </p>
              </div>

              {/* Trustpilot Reviews */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span 
                    className="font-semibold text-[#181A1F]" 
                    style={{ 
                      fontFamily: 'Manrope, sans-serif',
                      fontSize: '24px',
                      fontWeight: 600
                    }}
                  >
                    Trustpilot 4.4
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="relative">
                      <svg
                        className="w-5 h-5 text-gray-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                      {i < 4 && (
                        <svg
                          className="w-5 h-5 text-green-500 absolute top-0 left-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      )}
                      {i === 4 && (
                        <div className="absolute top-0 left-0 w-1/2 h-full overflow-hidden">
                          <svg
                            className="w-5 h-5 text-green-500"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Testimonial Slider */}
          <div className="relative">
            {/* Testimonial Card */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
              {/* User Profile Section */}
              <div className="flex items-start gap-4" style={{ marginBottom: '15px' }}>
                {/* Profile Picture Placeholder - Smiling woman with blonde hair (winking) */}
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-yellow-100 to-yellow-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <svg className="w-12 h-12 text-yellow-600" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Face */}
                    <circle cx="50" cy="50" r="35" fill="#FCD34D" />
                    {/* Hair */}
                    <path d="M25 35 Q30 20 50 25 Q70 20 75 35 Q75 30 70 25 Q50 15 30 25 Q25 30 25 35" fill="#F59E0B" />
                    {/* Left eye (open) */}
                    <ellipse cx="40" cy="48" rx="4" ry="6" fill="#1F2937" />
                    {/* Right eye (winking) */}
                    <line x1="58" y1="48" x2="66" y2="48" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
                    {/* Smile */}
                    <path d="M35 60 Q50 70 65 60" stroke="#1F2937" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
                
                <div className="flex-1">
                  <h3 
                    className="font-semibold text-[#181A1F]" 
                    style={{ 
                      fontFamily: 'Manrope, sans-serif',
                      fontSize: '18px',
                      fontWeight: 600,
                      marginBottom: '4px'
                    }}
                  >
                    {testimonials[currentSlide].name}
                  </h3>
                  <span 
                    className="block" 
                    style={{ 
                      fontFamily: 'Manrope, sans-serif',
                      fontSize: '16px',
                      color: '#6B7280',
                      marginBottom: '8px'
                    }}
                  >
                    {testimonials[currentSlide].date}
                  </span>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                    <span 
                      className="font-semibold text-[#181A1F]" 
                      style={{ 
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '12px'
                      }}
                    >
                      {testimonials[currentSlide].rating}
                    </span>
                  </div>
                </div>
              </div>

              {/* Review Content */}
              <p 
                className="text-[#181A1F]"
                style={{ 
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '19px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  fontWeight: 400,
                  marginBottom: 0,
                  wordWrap: 'break-word',
                  overflowWrap: 'break-word',
                  whiteSpace: 'pre-line'
                }}
              >
                {testimonials[currentSlide].text.split('... Read more')[0]}
                {testimonials[currentSlide].text.includes('... Read more') && (
                  <>
                    ... <span 
                      className="cursor-pointer hover:underline" 
                      style={{ 
                        color: '#2563EB',
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '19px',
                        fontWeight: 400,
                        letterSpacing: '0%',
                        lineHeight: '100%'
                      }}
                    >
                      Read more
                    </span>
                  </>
                )}
              </p>
            </div>

            {/* Slider Navigation Indicators */}
            <div className="flex items-center gap-2 mt-6 justify-center md:justify-start">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-1 transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-[#181A1F] w-8'
                      : 'bg-gray-300 w-1'
                  }`}
                  style={{ borderRadius: '2px' }}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
