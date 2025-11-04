'use client';

import { useEffect } from 'react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md mx-auto z-10 animate-in fade-in zoom-in duration-200">
        {/* Content */}
        <div className="p-6 sm:p-8 text-center">
          {/* Success Icon with Confetti */}
          <div className="relative mb-4 sm:mb-6 flex justify-center">
            <div className="relative">
              {/* Confetti elements */}
              <div className="absolute -top-4 -left-4 w-3 h-3 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
              <div className="absolute -top-2 -right-6 w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="absolute top-2 -left-6 w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              <div className="absolute top-6 -right-4 w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.6s' }} />
              <div className="absolute -bottom-2 left-2 w-3 h-3 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '0.8s' }} />
              <div className="absolute -bottom-4 right-2 w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
              
              {/* Main checkmark circle */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-10 h-10 sm:w-12 sm:h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4" style={{ fontFamily: 'var(--font-manrope)' }}>
            Success!
          </h2>

          {/* Message */}
          <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed" style={{ fontFamily: 'var(--font-manrope)' }}>
            Your call has been scheduled successfully. Our team will contact you at the selected time.
          </p>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-8 py-2.5 sm:py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors font-medium text-sm sm:text-base touch-manipulation"
            style={{ fontFamily: 'var(--font-manrope)' }}
          >
            Close
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes zoom-in {
          from {
            transform: scale(0.95);
          }
          to {
            transform: scale(1);
          }
        }

        .animate-in {
          animation: fade-in 0.2s ease-out, zoom-in 0.2s ease-out;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-bounce {
          animation: bounce 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

