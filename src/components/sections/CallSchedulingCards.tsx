'use client';

import { useState } from 'react';
import CustomDateModal from '@/components/ui/CustomDateModal';
import SuccessModal from '@/components/ui/SuccessModal';

export default function CallSchedulingCards() {
  const [isCustomDateModalOpen, setIsCustomDateModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const cards = [
    {
      title: "Call Now",
      description: "Connect instantly with our team to get quick answers or immediate support.",
      icon: (
        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      ),
      onClick: () => {
        // Handle Call Now logic
        console.log('Call Now clicked');
      }
    },
    {
      title: "Call Today",
      description: "Schedule a call later today at a time that works best for you.",
      icon: (
        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      ),
      onClick: () => {
        // Handle Call Today logic
        console.log('Call Today clicked');
      }
    },
    {
      title: "Custom Date",
      description: "Pick a specific date and time that fits your schedule for a personalized consultation.",
      icon: (
        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
        </svg>
      ),
      isHighlighted: true,
      onClick: () => {
        setIsCustomDateModalOpen(true);
      }
    }
  ];

  const handleCustomDateSubmit = (date: Date, time: Date) => {
    // Here you can handle the submission (e.g., API call)
    console.log('Date selected:', date);
    console.log('Time selected:', time);
    
    // Close custom date modal and show success modal
    setIsCustomDateModalOpen(false);
    setIsSuccessModalOpen(true);
  };

  return (
    <>
      <div className="text-center px-4 sm:px-6 md:px-8 lg:px-10">
        <h3 className="text-[14px] sm:text-[16px] md:text-[15px] lg:text-[16px] font-semibold leading-[120%] sm:leading-[125%] text-[#221F1F] mb-3 sm:mb-4 md:mb-2 lg:mb-3 text-center px-2 sm:px-4" style={{ fontFamily: 'var(--font-manrope)' }}>
          Or would you like to schedule a call now?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-3 lg:gap-4 max-w-5xl mx-auto">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={card.onClick}
              className={`bg-white rounded-lg shadow-md p-4 sm:p-5 md:p-4 lg:p-5 hover:shadow-lg transition-all duration-300 cursor-pointer ${
                card.isHighlighted ? 'border-2 border-blue-300' : ''
              }`}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-2 lg:mb-3">
                <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-6 md:h-6 lg:w-7 lg:h-7 text-blue-500">
                  {card.icon}
                </div>
              </div>
              <h4 className="text-[14px] sm:text-[15px] md:text-[14px] lg:text-[15px] font-bold text-gray-800 mb-1.5 sm:mb-2 md:mb-1.5 lg:mb-2">
                {card.title}
              </h4>
              <p className="text-[12px] sm:text-[13px] md:text-[12px] lg:text-[13px] text-gray-600 leading-tight sm:leading-snug">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Date Modal */}
      <CustomDateModal
        isOpen={isCustomDateModalOpen}
        onClose={() => setIsCustomDateModalOpen(false)}
        onSubmit={handleCustomDateSubmit}
      />

      {/* Success Modal */}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </>
  );
}

