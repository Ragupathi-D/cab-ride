'use client';

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const isSupportPage = pathname === '/support';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Simple header for support page
  if (isSupportPage) {
    return (
      <header className="w-full z-20 bg-white flex-shrink-0 relative">
        <div className="px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-2 lg:py-2.5">
          <div className="flex flex-col items-center sm:items-start">
            <Image 
              src="/tenride-logo1.png" 
              alt="TENRIDE - Experience the World with Us" 
              width={160}
              height={48}
              priority
              className="object-contain w-[120px] h-[36px] sm:w-[140px] sm:h-[42px] md:w-[140px] md:h-[42px] lg:w-[150px] lg:h-[45px]"
            />
          </div>
        </div>
      </header>
    );
  }
  
  // Dark green header for other pages (outstation, etc.)
  return (
    <header className="w-full z-20 flex-shrink-0 relative overflow-x-hidden" style={{ backgroundColor: '#016F4A' }}>
      <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-3 md:py-4">
        <div className="flex items-center justify-between">
          {/* Mobile Hamburger Menu - Only visible on mobile (left side) */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white flex-shrink-0"
            aria-label="Toggle menu"
          >
            <svg 
              className="w-7 h-7" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2.5} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2.5} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              )}
            </svg>
          </button>

          {/* Logo Section - Center on mobile */}
          <Link href="/" className="flex items-center flex-1 md:flex-initial justify-center md:justify-start">
            {/* Mobile: Full logo with text */}
            <div className="md:hidden flex flex-col items-center">
              <div className="text-white font-bold text-xl leading-tight tracking-wide">TENRIDE</div>
              <div className="text-white text-[10px] leading-tight mt-0.5 tracking-wide">EXPERIENCE THE WORLD WITH US</div>
            </div>
            {/* Desktop: SVG logo */}
            <div className="hidden md:block">
              <Image 
                src="/tenride-outstation-logo.svg" 
                alt="TENRIDE - Experience the World with Us" 
                width={106}
                height={24}
                priority
                className="object-contain h-7"
              />
            </div>
          </Link>

          {/* Navigation Links - Center (hidden on mobile) */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link 
              href="/" 
              className={`text-white font-medium transition-colors duration-200 text-sm lg:text-base ${
                pathname === '/' ? 'underline underline-offset-4' : 'hover:text-blue-200'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className={`text-white font-medium transition-colors duration-200 text-sm lg:text-base ${
                pathname === '/about' ? 'underline underline-offset-4' : 'hover:text-blue-200'
              }`}
            >
              About
            </Link>
            <Link 
              href="/blogs" 
              className={`text-white font-medium transition-colors duration-200 text-sm lg:text-base ${
                pathname === '/blogs' ? 'underline underline-offset-4' : 'hover:text-blue-200'
              }`}
            >
              Blogs
            </Link>
            <Link 
              href="/contact" 
              className={`text-white font-medium transition-colors duration-200 text-sm lg:text-base ${
                pathname === '/contact' ? 'underline underline-offset-4' : 'hover:text-blue-200'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Icons - Right */}
          <div className="flex items-center gap-3 md:gap-6">
            {/* Notification Bell Icon */}
            <button 
              aria-label="Notifications"
              className="text-white hover:opacity-80 transition-opacity duration-200"
            >
              <svg 
                className="w-6 h-6 md:w-6 md:h-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" 
                />
              </svg>
            </button>
            
            {/* User Profile Icon */}
            <button 
              aria-label="User Profile"
              className="text-white hover:opacity-80 transition-opacity duration-200"
            >
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
                <svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                  />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation - Hamburger Menu Dropdown */}
        {mobileMenuOpen && (
          <nav className="md:hidden flex flex-col gap-3 mt-3 pt-3 border-t border-white/20 pb-3">
            <Link 
              href="/" 
              onClick={() => setMobileMenuOpen(false)}
              className={`text-white text-base font-medium py-2 px-2 ${
                pathname === '/' ? 'bg-white/10 rounded-lg' : 'hover:bg-white/5 rounded-lg transition-colors'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              onClick={() => setMobileMenuOpen(false)}
              className={`text-white text-base font-medium py-2 px-2 ${
                pathname === '/about' ? 'bg-white/10 rounded-lg' : 'hover:bg-white/5 rounded-lg transition-colors'
              }`}
            >
              About
            </Link>
            <Link 
              href="/blogs" 
              onClick={() => setMobileMenuOpen(false)}
              className={`text-white text-base font-medium py-2 px-2 ${
                pathname === '/blogs' ? 'bg-white/10 rounded-lg' : 'hover:bg-white/5 rounded-lg transition-colors'
              }`}
            >
              Blogs
            </Link>
            <Link 
              href="/contact" 
              onClick={() => setMobileMenuOpen(false)}
              className={`text-white text-base font-medium py-2 px-2 ${
                pathname === '/contact' ? 'bg-white/10 rounded-lg' : 'hover:bg-white/5 rounded-lg transition-colors'
              }`}
            >
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
