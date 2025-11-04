export default function MakeYourTripSection() {
  const features = [
    {
      icon: '/route.svg',
      title: 'Trusted Network',
      description: 'Our commitment to quality extends far beyond delivery.',
    },
    {
      icon: '/price-1.svg',
      title: 'Thoughtful Planning',
      description: 'Our commitment to quality extends far beyond delivery.',
    },
    {
      icon: '/limo.svg',
      title: 'Extended Support',
      description: 'Our commitment to quality extends far beyond delivery.',
    },
    {
      icon: '/limo.svg',
      title: 'Quality Guarantee',
      description: 'Our commitment to quality extends far beyond delivery.',
    },
  ];

  return (
    <section className="w-full bg-white py-8 sm:py-12 md:py-16 lg:py-20 overflow-x-hidden">
      <div className="mx-auto w-full max-w-[1360px] px-4 md:px-6 lg:px-10 py-8 sm:py-12 md:py-20">
        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-semibold text-[#181A1F] text-left mb-6 sm:mb-8 md:mb-12 lg:mb-16" style={{ fontFamily: 'Manrope, sans-serif', lineHeight: '100%' }}>
          Make Your Trip Your Way With Us
        </h2>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white shadow-sm border border-[#E5E5E5] hover:shadow-md transition-shadow duration-200 flex flex-col items-start text-left"
              style={{
                borderRadius: '18px',
                borderWidth: '1px',
                paddingTop: '20px',
                paddingRight: '20px',
                paddingBottom: '20px',
                paddingLeft: '20px',
              }}
            >
              {/* Icon */}
              <div className="mb-3 sm:mb-[14px] flex-shrink-0">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14"
                />
              </div>

              {/* Title */}
              <h3 className="text-base sm:text-lg font-semibold text-[#181A1F] mb-2 sm:mb-[14px]" style={{ fontFamily: 'Manrope, sans-serif', lineHeight: '100%' }}>
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#181A1F] leading-relaxed" style={{ fontFamily: 'Manrope, sans-serif', lineHeight: '130%', fontWeight: '500' }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

