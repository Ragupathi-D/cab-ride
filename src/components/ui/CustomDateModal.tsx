'use client';

import { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface CustomDateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (date: Date, time: Date) => void;
}

export default function CustomDateModal({ isOpen, onClose, onSubmit }: CustomDateModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const [errors, setErrors] = useState({ date: false, time: false });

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

  const handleSubmit = () => {
    if (!selectedDate) {
      setErrors(prev => ({ ...prev, date: true }));
      return;
    }
    if (!selectedTime) {
      setErrors(prev => ({ ...prev, time: true }));
      return;
    }

    // Combine date and time
    const combinedDateTime = new Date(selectedDate);
    combinedDateTime.setHours(selectedTime.getHours());
    combinedDateTime.setMinutes(selectedTime.getMinutes());
    
    onSubmit(selectedDate, selectedTime);
    setSelectedDate(null);
    setSelectedTime(null);
    setErrors({ date: false, time: false });
  };

  const handleClose = () => {
    setSelectedDate(null);
    setSelectedTime(null);
    setErrors({ date: false, time: false });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md mx-auto z-10 animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-manrope)' }}>
            Custom Date
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 active:text-gray-800 transition-colors text-2xl leading-none w-8 h-8 flex items-center justify-center touch-manipulation"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Date Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'var(--font-manrope)' }}>
              Date <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <DatePicker
                selected={selectedDate}
                onChange={(date) => {
                  setSelectedDate(date);
                  setErrors(prev => ({ ...prev, date: false }));
                }}
                minDate={new Date()}
                dateFormat="MMM dd, yyyy"
                placeholderText="Select Date"
                className={`w-full px-4 py-2.5 sm:py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10 text-sm sm:text-base ${
                  errors.date ? 'border-red-500' : 'border-gray-300'
                }`}
                wrapperClassName="w-full"
                calendarClassName="responsive-calendar"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            {errors.date && (
              <p className="text-red-500 text-xs mt-1">Please select a date</p>
            )}
          </div>

          {/* Time Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2" style={{ fontFamily: 'var(--font-manrope)' }}>
              Time <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <DatePicker
                selected={selectedTime}
                onChange={(time) => {
                  setSelectedTime(time);
                  setErrors(prev => ({ ...prev, time: false }));
                }}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={15}
                dateFormat="h:mm aa"
                placeholderText="Select Time"
                className={`w-full px-4 py-2.5 sm:py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10 text-sm sm:text-base ${
                  errors.time ? 'border-red-500' : 'border-gray-300'
                }`}
                wrapperClassName="w-full"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            {errors.time && (
              <p className="text-red-500 text-xs mt-1">Please select a time</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-4 sm:p-6 border-t border-gray-200">
          <button
            onClick={handleClose}
            className="flex-1 px-4 py-2.5 sm:py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 active:bg-gray-300 transition-colors font-medium text-sm sm:text-base touch-manipulation"
            style={{ fontFamily: 'var(--font-manrope)' }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2.5 sm:py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors font-medium text-sm sm:text-base touch-manipulation"
            style={{ fontFamily: 'var(--font-manrope)' }}
          >
            Submit
          </button>
        </div>
      </div>

      <style jsx global>{`
        .react-datepicker-wrapper {
          width: 100%;
        }
        
        .react-datepicker__input-container input {
          width: 100%;
          font-size: 14px;
          font-family: var(--font-manrope);
        }

        @media (max-width: 640px) {
          .react-datepicker {
            font-size: 14px;
          }
          
          .react-datepicker__time-container {
            width: 80px;
          }
        }

        .responsive-calendar .react-datepicker__month-container {
          width: 100%;
        }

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
      `}</style>
    </div>
  );
}

