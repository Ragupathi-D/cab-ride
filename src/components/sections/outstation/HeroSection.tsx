'use client';

import { useState } from 'react';

export default function HeroSection() {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [cabType, setCabType] = useState<'outstation' | 'tourism'>('outstation');
  const [addReturn, setAddReturn] = useState(false);
  const [destination, setDestination] = useState('');
  const [vehicle, setVehicle] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search logic here
    if (cabType === 'tourism') {
      console.log({ destination, vehicle, cabType });
    } else {
      console.log({ pickup, dropoff, date, time, cabType, addReturn });
    }
  };

  const swapLocations = () => {
    const temp = pickup;
    setPickup(dropoff);
    setDropoff(temp);
  };

  return (
    <section className="relative w-full pt-4 sm:pt-6 md:pt-10 pb-0 bg-white overflow-x-hidden">
      {/* Container with max-width 1360px and 40px padding */}
      <div className="w-full max-w-[1360px] mx-auto px-4 md:px-6 lg:px-10">
        {/* Background Image - with responsive dimensions */}
        <div 
          className="relative w-full h-auto min-h-[400px] sm:min-h-[450px] md:min-h-[500px] lg:h-[500px] bg-cover bg-center bg-no-repeat overflow-hidden"
          style={{
            backgroundImage: 'url(/home-outstation-cabs.png)',
            borderRadius: '18px',
          }}
        >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Content Container - positioned properly on the image with padding inside */}
        <div className="relative z-10 w-full h-full flex items-end pb-6 sm:pb-8 md:pb-10">
          <div className="w-full mx-auto px-4 md:px-6 lg:px-10">
            <div className="flex flex-col items-start text-left w-full max-w-5xl">
          {/* Step 1: "Where to go?" Heading */}
          <h1 className="text-[20px] sm:text-[24px] md:text-[32px] lg:text-[36px] font-bold text-white mb-4 sm:mb-6 md:mb-8">
            Where to go?
          </h1>
          
          {/* Step 2: Cab Type Selection Pills */}
          <div className="flex justify-center gap-2 sm:gap-3 mb-4 sm:mb-6 md:mb-8">
            <button
              onClick={() => setCabType('outstation')}
              className={`h-7 sm:h-8 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-medium transition-all duration-200 border flex items-center justify-center text-xs sm:text-sm md:text-base ${
                cabType === 'outstation'
                  ? 'text-white shadow-lg'
                  : 'bg-transparent text-white border-[#016F4A]'
              }`}
              style={{ 
                borderRadius: '32px',
                backgroundColor: cabType === 'outstation' ? '#016F4A' : 'transparent',
                borderColor: '#016F4A'
              }}
            >
              Outstation Cabs
            </button>
            <button
              onClick={() => setCabType('tourism')}
              className={`h-7 sm:h-8 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-medium transition-all duration-200 border flex items-center justify-center text-xs sm:text-sm md:text-base ${
                cabType === 'tourism'
                  ? 'text-white shadow-lg'
                  : 'bg-transparent text-white'
              }`}
              style={{ 
                borderRadius: '32px',
                backgroundColor: cabType === 'tourism' ? '#016F4A' : 'transparent',
                borderColor: cabType === 'tourism' ? '#016F4A' : '#FFFFFF'
              }}
            >
              Tourism Cabs
            </button>
          </div>

          {/* Step 3: Search Form */}
          <form onSubmit={handleSearch} className="w-full max-w-full bg-white rounded-lg shadow-2xl p-3 sm:p-4 md:p-6">
            {/* Single Line Search Form */}
            <div className="flex flex-col lg:flex-row gap-2 sm:gap-3 lg:gap-2 w-full">
              {/* From Input */}
              <div className="flex-1 min-w-0">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.15454 5.9766C8.27769 6.09976 8.44622 6.17754 8.64067 6.17754L15.8225 6.17754L15.8225 13.3594C15.8225 13.7353 16.1336 14.0465 16.5096 14.0465C16.8855 14.0465 17.1967 13.7353 17.1967 13.3594L17.1967 5.49047C17.1967 5.11452 16.8855 4.80339 16.5096 4.80339L8.64067 4.80339C8.26473 4.80339 7.9536 5.11452 7.9536 5.49047C7.94712 5.67844 8.03139 5.85345 8.15454 5.9766Z" fill="#6B7280"/>
                      <path d="M5.00477 16.9957C5.27053 17.2614 5.71129 17.2614 5.97704 16.9957L16.8859 6.08678C17.1517 5.82103 17.1517 5.38027 16.8859 5.11451C16.6202 4.84876 16.1794 4.84876 15.9137 5.11451L5.00477 16.0234C4.73902 16.2892 4.73902 16.7299 5.00477 16.9957Z" fill="#6B7280"/>
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    placeholder="From"
                    className="w-full max-w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 text-sm md:text-base"
                    required
                  />
                </div>
              </div>

              {/* Swap Button */}
              <button
                type="button"
                onClick={swapLocations}
                className="flex-shrink-0 self-center lg:self-auto lg:mt-0 p-2 transition-colors duration-200"
                aria-label="Swap locations"
              >
                <svg className="w-6 h-6 sm:w-8 sm:h-8 md:w-[30px] md:h-[30px]" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.6938 0H8.47292C3.16458 0 0 3.16458 0 8.47292V20.6792C0 26.0021 3.16458 29.1667 8.47292 29.1667H20.6792C25.9875 29.1667 29.1521 26.0021 29.1521 20.6938V8.47292C29.1667 3.16458 26.0021 0 20.6938 0ZM22.8813 17.5729C22.8229 17.7042 22.75 17.8208 22.6479 17.9229L18.3458 22.225C18.1271 22.4437 17.85 22.5458 17.5729 22.5458C17.2958 22.5458 17.0188 22.4437 16.8 22.225C16.3771 21.8021 16.3771 21.1021 16.8 20.6792L19.2354 18.2437H7.29167C6.69375 18.2437 6.19792 17.7479 6.19792 17.15C6.19792 16.5521 6.69375 16.0562 7.29167 16.0562H21.875C22.0208 16.0562 22.1521 16.0854 22.2979 16.1437C22.5604 16.2604 22.7792 16.4646 22.8958 16.7417C22.9979 17.0042 22.9979 17.2958 22.8813 17.5729ZM21.875 13.1104H7.29167C7.14583 13.1104 7.01458 13.0813 6.86875 13.0229C6.60625 12.9062 6.3875 12.7021 6.27083 12.425C6.15417 12.1625 6.15417 11.8562 6.27083 11.5937C6.34375 11.4625 6.41667 11.3458 6.51875 11.2437L10.8208 6.94167C11.2438 6.51875 11.9437 6.51875 12.3667 6.94167C12.7896 7.36458 12.7896 8.06458 12.3667 8.4875L9.93125 10.9229H21.875C22.4729 10.9229 22.9688 11.4187 22.9688 12.0167C22.9688 12.6146 22.4729 13.1104 21.875 13.1104Z" fill="#016F4A"/>
                </svg>
              </button>

              {/* To Input */}
              <div className="flex-1 min-w-0">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.15454 16.0234C8.27769 15.9002 8.44622 15.8225 8.64067 15.8225L15.8225 15.8225L15.8225 8.64061C15.8225 8.26467 16.1336 7.95354 16.5096 7.95354C16.8855 7.95354 17.1967 8.26467 17.1967 8.64061L17.1967 16.5095C17.1967 16.8855 16.8855 17.1966 16.5096 17.1966L8.64067 17.1966C8.26473 17.1966 7.9536 16.8855 7.9536 16.5095C7.94712 16.3216 8.03139 16.1466 8.15454 16.0234Z" fill="#6B7280"/>
                      <path d="M5.00477 5.00433C5.27053 4.73857 5.71129 4.73857 5.97704 5.00433L16.8859 15.9132C17.1517 16.179 17.1517 16.6197 16.8859 16.8855C16.6202 17.1512 16.1794 17.1512 15.9137 16.8855L5.00477 5.9766C4.73902 5.71084 4.73902 5.27008 5.00477 5.00433Z" fill="#6B7280"/>
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    placeholder="To"
                    className="w-full max-w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 text-sm md:text-base"
                    required
                  />
                </div>
              </div>

              {/* Depart Date Input */}
              <div className="flex-1 min-w-0">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7.33301 5.27081C6.95717 5.27081 6.64551 4.95915 6.64551 4.58331V1.83331C6.64551 1.45748 6.95717 1.14581 7.33301 1.14581C7.70884 1.14581 8.02051 1.45748 8.02051 1.83331V4.58331C8.02051 4.95915 7.70884 5.27081 7.33301 5.27081Z" fill="#6B7280"/>
                      <path d="M14.667 5.27081C14.2912 5.27081 13.9795 4.95915 13.9795 4.58331V1.83331C13.9795 1.45748 14.2912 1.14581 14.667 1.14581C15.0428 1.14581 15.3545 1.45748 15.3545 1.83331V4.58331C15.3545 4.95915 15.0428 5.27081 14.667 5.27081Z" fill="#6B7280"/>
                      <path d="M7.79167 13.2917C7.6725 13.2917 7.55333 13.2642 7.44333 13.2184C7.32417 13.1725 7.2325 13.1083 7.14083 13.0258C6.97583 12.8517 6.875 12.6225 6.875 12.375C6.875 12.2559 6.9025 12.1367 6.94834 12.0267C6.99417 11.9167 7.05833 11.8159 7.14083 11.7242C7.2325 11.6417 7.32417 11.5775 7.44333 11.5317C7.77333 11.3942 8.18583 11.4675 8.4425 11.7242C8.6075 11.8984 8.70833 12.1367 8.70833 12.375C8.70833 12.43 8.69917 12.4942 8.69 12.5584C8.68083 12.6134 8.6625 12.6684 8.635 12.7234C8.61667 12.7784 8.58917 12.8334 8.5525 12.8884C8.525 12.9342 8.47917 12.98 8.4425 13.0258C8.26833 13.1908 8.03 13.2917 7.79167 13.2917Z" fill="#6B7280"/>
                      <path d="M10.9997 13.2917C10.8805 13.2917 10.7613 13.2642 10.6513 13.2184C10.5322 13.1725 10.4405 13.1083 10.3488 13.0258C10.1838 12.8517 10.083 12.6225 10.083 12.375C10.083 12.2558 10.1105 12.1367 10.1563 12.0267C10.2022 11.9167 10.2663 11.8158 10.3488 11.7242C10.4405 11.6417 10.5322 11.5775 10.6513 11.5317C10.9813 11.385 11.3938 11.4675 11.6505 11.7242C11.8155 11.8983 11.9163 12.1367 11.9163 12.375C11.9163 12.43 11.9072 12.4942 11.898 12.5584C11.8888 12.6134 11.8705 12.6683 11.843 12.7233C11.8247 12.7783 11.7972 12.8333 11.7605 12.8883C11.733 12.9342 11.6872 12.98 11.6505 13.0258C11.4763 13.1908 11.238 13.2917 10.9997 13.2917Z" fill="#6B7280"/>
                      <path d="M14.2087 13.2917C14.0895 13.2917 13.9703 13.2642 13.8603 13.2184C13.7412 13.1725 13.6495 13.1083 13.5578 13.0258C13.5212 12.98 13.4845 12.9342 13.4478 12.8883C13.4112 12.8333 13.3837 12.7783 13.3653 12.7233C13.3378 12.6683 13.3195 12.6134 13.3103 12.5584C13.3012 12.4942 13.292 12.43 13.292 12.375C13.292 12.1367 13.3928 11.8983 13.5578 11.7242C13.6495 11.6417 13.7412 11.5775 13.8603 11.5317C14.1995 11.385 14.6028 11.4675 14.8595 11.7242C15.0245 11.8983 15.1253 12.1367 15.1253 12.375C15.1253 12.43 15.1162 12.4942 15.107 12.5584C15.0978 12.6134 15.0795 12.6683 15.052 12.7233C15.0337 12.7783 15.0062 12.8333 14.9695 12.8883C14.942 12.9342 14.8962 12.98 14.8595 13.0258C14.6853 13.1908 14.447 13.2917 14.2087 13.2917Z" fill="#6B7280"/>
                      <path d="M7.79167 16.5C7.6725 16.5 7.55333 16.4725 7.44333 16.4267C7.33333 16.3809 7.2325 16.3167 7.14083 16.2342C6.97583 16.06 6.875 15.8217 6.875 15.5834C6.875 15.4642 6.9025 15.345 6.94834 15.235C6.99417 15.1159 7.05833 15.015 7.14083 14.9325C7.48 14.5934 8.10333 14.5934 8.4425 14.9325C8.6075 15.1067 8.70833 15.345 8.70833 15.5834C8.70833 15.8217 8.6075 16.06 8.4425 16.2342C8.26833 16.3992 8.03 16.5 7.79167 16.5Z" fill="#6B7280"/>
                      <path d="M10.9997 16.5C10.7613 16.5 10.523 16.3992 10.3488 16.2342C10.1838 16.06 10.083 15.8217 10.083 15.5834C10.083 15.4642 10.1105 15.345 10.1563 15.235C10.2022 15.1159 10.2663 15.015 10.3488 14.9325C10.688 14.5934 11.3113 14.5934 11.6505 14.9325C11.733 15.015 11.7972 15.1159 11.843 15.235C11.8888 15.345 11.9163 15.4642 11.9163 15.5834C11.9163 15.8217 11.8155 16.06 11.6505 16.2342C11.4763 16.3992 11.238 16.5 10.9997 16.5Z" fill="#6B7280"/>
                      <path d="M14.2087 16.5C13.9703 16.5 13.732 16.3992 13.5578 16.2342C13.4753 16.1517 13.4112 16.0509 13.3653 15.9317C13.3195 15.8217 13.292 15.7025 13.292 15.5834C13.292 15.4642 13.3195 15.345 13.3653 15.235C13.4112 15.1159 13.4753 15.0151 13.5578 14.9326C13.7687 14.7217 14.0895 14.6209 14.3828 14.685C14.447 14.6942 14.502 14.7125 14.557 14.74C14.612 14.7584 14.667 14.7859 14.722 14.8226C14.7678 14.8501 14.8137 14.8959 14.8595 14.9326C15.0245 15.1067 15.1253 15.345 15.1253 15.5834C15.1253 15.8217 15.0245 16.06 14.8595 16.2342C14.6853 16.3992 14.447 16.5 14.2087 16.5Z" fill="#6B7280"/>
                      <path d="M18.7913 9.01996H3.20801C2.83217 9.01996 2.52051 8.70829 2.52051 8.33246C2.52051 7.95663 2.83217 7.64496 3.20801 7.64496H18.7913C19.1672 7.64496 19.4788 7.95663 19.4788 8.33246C19.4788 8.70829 19.1672 9.01996 18.7913 9.01996Z" fill="#6B7280"/>
                      <path d="M14.6667 20.8541H7.33333C3.9875 20.8541 2.0625 18.9291 2.0625 15.5833V7.79165C2.0625 4.44581 3.9875 2.52081 7.33333 2.52081H14.6667C18.0125 2.52081 19.9375 4.44581 19.9375 7.79165V15.5833C19.9375 18.9291 18.0125 20.8541 14.6667 20.8541ZM7.33333 3.89581C4.71167 3.89581 3.4375 5.16998 3.4375 7.79165V15.5833C3.4375 18.205 4.71167 19.4791 7.33333 19.4791H14.6667C17.2883 19.4791 18.5625 18.205 18.5625 15.5833V7.79165C18.5625 5.16998 17.2883 3.89581 14.6667 3.89581H7.33333Z" fill="#6B7280"/>
                    </svg>
                  </div>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={`w-full max-w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base no-calendar-icon ${
                      !date ? 'text-transparent' : 'text-gray-900'
                    }`}
                    required
                  />
                  {!date && (
                    <div className="absolute left-10 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-sm md:text-base">
                      Depart
                    </div>
                  )}
                </div>
              </div>

              {/* Pickup Time Input */}
              <div className="flex-1 min-w-0">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.9997 20.8541C5.56384 20.8541 1.14551 16.4358 1.14551 11C1.14551 5.56415 5.56384 1.14581 10.9997 1.14581C16.4355 1.14581 20.8538 5.56415 20.8538 11C20.8538 16.4358 16.4355 20.8541 10.9997 20.8541ZM10.9997 2.52081C6.32467 2.52081 2.52051 6.32498 2.52051 11C2.52051 15.675 6.32467 19.4791 10.9997 19.4791C15.6747 19.4791 19.4788 15.675 19.4788 11C19.4788 6.32498 15.6747 2.52081 10.9997 2.52081Z" fill="#6B7280"/>
                      <path d="M14.4008 14.6025C14.2816 14.6025 14.1624 14.575 14.0524 14.5017L11.2108 12.8058C10.5049 12.3842 9.98242 11.4583 9.98242 10.6425V6.88416C9.98242 6.50832 10.2941 6.19666 10.6699 6.19666C11.0458 6.19666 11.3574 6.50832 11.3574 6.88416V10.6425C11.3574 10.9725 11.6324 11.4583 11.9166 11.6233L14.7583 13.3192C15.0883 13.5117 15.1891 13.9333 14.9966 14.2633C14.8591 14.4833 14.6299 14.6025 14.4008 14.6025Z" fill="#6B7280"/>
                    </svg>
                  </div>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className={`w-full max-w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm md:text-base no-calendar-icon ${
                      !time ? 'text-transparent' : 'text-gray-900'
                    }`}
                    required
                  />
                  {!time && (
                    <div className="absolute left-10 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-sm md:text-base">
                      Pickup Time
                    </div>
                  )}
                </div>
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="flex-shrink-0 text-white font-semibold py-2.5 sm:py-3 px-4 md:px-6 lg:px-8 transition-colors duration-200 flex items-center justify-center gap-2 w-full lg:w-auto text-sm sm:text-base"
                style={{
                  background: 'linear-gradient(97.84deg, #1FA175 -6.93%, #094F38 97.93%)',
                  borderRadius: '9999px'
                }}
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
                <span>Search</span>
              </button>
            </div>
          </form>

          {/* Step 4: Add Return Toggle - Outside the form box */}
          <div className="flex items-center gap-2 sm:gap-3 mt-3 sm:mt-4">
            <button
              type="button"
              onClick={() => setAddReturn(!addReturn)}
              className={`relative inline-flex h-5 w-10 sm:h-6 sm:w-11 items-center rounded-full transition-colors duration-200 ${
                addReturn ? '' : 'bg-gray-300'
              }`}
              style={addReturn ? { backgroundColor: '#016F4A' } : {}}
              role="switch"
              aria-checked={addReturn}
            >
              <span
                className={`inline-block h-3 w-3 sm:h-4 sm:w-4 transform rounded-full bg-white transition-transform duration-200 ${
                  addReturn ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <label className="text-white font-medium text-xs sm:text-sm md:text-base cursor-pointer" onClick={() => setAddReturn(!addReturn)}>
              Add Return
            </label>
          </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

