'use client';

import { useState } from 'react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: 'What payment methods are accepted for booking tickets?',
      answer: 'We accept a variety of payment methods, including credit/debit cards and popular digital payment options. You can view the available payment methods during the checkout process.',
    },
    {
      id: 2,
      question: 'Can I book a cab for someone else using the app?',
      answer: 'Yes, you can book a cab for someone else using our app. Simply enter their pickup location and contact details, and complete the booking on their behalf.',
    },
    {
      id: 3,
      question: 'How do I book an outstation cab?',
      answer: 'You can book an outstation cab easily through our website or mobile app. Simply enter your pickup and drop-off locations, select your travel date and time, choose your preferred vehicle, and complete the booking process.',
    },
    {
      id: 4,
      question: 'What payment methods are accepted for booking tickets?',
      answer: 'We accept a variety of payment methods, including credit/debit cards and popular digital payment options. You can view the available payment methods during the checkout process.',
    },
    {
      id: 5,
      question: 'Can I book a cab for someone else using the app?',
      answer: 'Yes, you can book a cab for someone else using our app. Simply enter their pickup location and contact details, and complete the booking on their behalf.',
    },
    {
      id: 6,
      question: 'What payment methods are accepted for booking tickets?',
      answer: 'We accept a variety of payment methods, including credit/debit cards and popular digital payment options. You can view the available payment methods during the checkout process.',
    },
  ];

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="w-full bg-[#F5F5F5] py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 md:px-10 lg:px-[100px]">
        {/* Title */}
        <div className="mb-8 sm:mb-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
            style={{
              fontFamily: 'Manrope, sans-serif',
              lineHeight: '100%',
              letterSpacing: '0%',
              fontWeight: 600,
              fontStyle: 'normal',
              verticalAlign: 'middle',
              color: '#181A1F',
            }}
          >
            Popular Questions
          </h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-transparent"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full flex items-start justify-between gap-4 py-3 transition-colors duration-200"
              >
                <span
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '18px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    fontWeight: 600,
                    fontStyle: 'normal',
                    color: openId === faq.id ? '#016F4A' : '#170F49',
                    textAlign: 'left',
                  }}
                >
                  {faq.question}
                </span>
                {/* Plus/Minus Icon */}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex-shrink-0 mt-1"
                >
                  {openId === faq.id ? (
                    <path
                      d="M4 8H12"
                      stroke="#9CA3AF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  ) : (
                    <>
                      <path
                        d="M8 4V12"
                        stroke="#9CA3AF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M4 8H12"
                        stroke="#9CA3AF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </>
                  )}
                </svg>
              </button>
              
              {openId === faq.id && (
                <div className="mt-3">
                  <p
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontSize: '16px',
                      lineHeight: '166%',
                      letterSpacing: '0%',
                      fontWeight: 400,
                      fontStyle: 'normal',
                      color: '#9CA3AF',
                      textAlign: 'left',
                      paddingLeft: '0px',
                    }}
                  >
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

