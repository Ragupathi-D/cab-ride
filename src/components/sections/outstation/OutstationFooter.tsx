import Image from "next/image";
import Link from "next/link";

export default function OutstationFooter() {
  return (
    <footer className="w-full bg-[#016F4A] text-white relative z-10">
      <div className="max-w-[1360px] mx-auto px-4 md:px-10 lg:px-[100px] py-8 sm:py-12 md:py-16">
        {/* Main Footer Content - Three Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-16 lg:gap-24 mb-8 sm:mb-12">
          {/* Left Column - Logo and Description */}
          <div className="space-y-4">
            {/* Logo */}
            <div className="flex flex-col">
              <Image 
                src="/footer.svg" 
                alt="TENRIDE - Experience the World with Us" 
                width={131}
                height={30}
                className="object-contain w-[131px] h-[30px] mb-3"
              />
            </div>
            
            {/* Description */}
            <p 
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 400,
                fontStyle: 'Regular',
                fontSize: '14px',
                lineHeight: '22px',
                letterSpacing: '0%',
              }}
              className="text-white"
            >
              Enjoy hassle-free travel with Tenride. Handpicked itineraries, verified stays & vendors, plus free travel insurance – making every journey safe, smooth.
            </p>
            
            {/* Request a Call Button */}
            <button
              className="border border-white text-white px-6 py-2.5 rounded-lg hover:bg-white hover:text-[#016F4A] transition-colors duration-200 mt-4"
            >
              Request a call
            </button>
          </div>

          {/* Middle Column - INFO Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold uppercase tracking-wide">
              INFO
            </h4>
            <nav className="space-y-3">
              <Link 
                href="/about" 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 400,
                  fontStyle: 'Regular',
                  fontSize: '16px',
                  lineHeight: '140%',
                  letterSpacing: '0%',
                }}
                className="text-white hover:text-gray-200 transition-colors duration-200 block"
              >
                About
              </Link>
              <Link 
                href="/contact" 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 400,
                  fontStyle: 'Regular',
                  fontSize: '16px',
                  lineHeight: '140%',
                  letterSpacing: '0%',
                }}
                className="text-white hover:text-gray-200 transition-colors duration-200 block"
              >
                Contact
              </Link>
              <Link 
                href="/privacy-policy" 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 400,
                  fontStyle: 'Regular',
                  fontSize: '16px',
                  lineHeight: '140%',
                  letterSpacing: '0%',
                }}
                className="text-white hover:text-gray-200 transition-colors duration-200 block"
              >
                Privacy Policy
              </Link>
              <Link 
                href="#faq" 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 400,
                  fontStyle: 'Regular',
                  fontSize: '16px',
                  lineHeight: '140%',
                  letterSpacing: '0%',
                }}
                className="text-white hover:text-gray-200 transition-colors duration-200 block"
              >
                FAQ
              </Link>
            </nav>
          </div>

          {/* Right Column - CONTACTS */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold uppercase tracking-wide">
              CONTACTS
            </h4>
            <div className="space-y-3">
              <a 
                href="tel:+919444571589"
                className="text-white hover:text-gray-200 transition-colors duration-200 block"
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 400,
                  fontStyle: 'Regular',
                  fontSize: '16px',
                  lineHeight: '140%',
                  letterSpacing: '0%',
                }}
              >
                +919444571589
              </a>
              <a 
                href="mailto:contact@tenride.com"
                className="text-white hover:text-gray-200 transition-colors duration-200 block"
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 400,
                  fontStyle: 'Regular',
                  fontSize: '16px',
                  lineHeight: '140%',
                  letterSpacing: '0%',
                }}
              >
                contact@tenride.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Copyright and Social Icons */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 sm:pt-8 mb-8 sm:mb-16">
          {/* Copyright Text */}
          <p 
            className="text-white text-xs sm:text-sm text-center md:text-left"
            style={{
              fontFamily: 'Manrope, sans-serif',
              fontWeight: 400,
              fontStyle: 'Regular',
              lineHeight: '150%',
              letterSpacing: '0%',
            }}
          >
            © 2025 by Tenride. All Rights Reserved. Trade name: Tenride Legal name: Gotenride PVT LTD
          </p>
          
          {/* Social Media Icons */}
          <div className="flex items-center gap-4">
            {/* WhatsApp Icon */}
            <a 
              href="https://wa.me/919444571589"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-white hover:text-gray-200 transition-colors duration-200"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </a>
            
            {/* Facebook Icon */}
            <a 
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-white hover:text-gray-200 transition-colors duration-200"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            
            {/* Instagram Icon */}
            <a 
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white hover:text-gray-200 transition-colors duration-200"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            
            {/* Telegram Icon */}
            <a 
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="text-white hover:text-gray-200 transition-colors duration-200"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.169 1.858-.896 6.726-.896 6.726-.896 6.726-1.262 8.527-1.549 8.527-.287 0-.754-.358-1.549-.358-.508 0-.896.089-1.636.627-.74.538-2.985 2.03-4.162 2.817-.523.358-.896.627-1.262.627-.366 0-.508-.179-.896-.627-2.985-2.817-4.162-4.828-.896-1.011 1.636-1.011 3.351 0 4.162.896.896 1.636 1.262 2.248 1.262.612 0 .896-.179 2.248-1.262.896-.896 1.636-1.262 2.248-1.262.612 0 .896.179 2.248 1.262.896.896 1.636 1.262 2.248 1.262.612 0 1.262-.366 1.636-1.262.358-.896 1.262-4.162 1.636-8.527.179-2.248.358-3.351.896-4.162.538-.896 1.262-1.549 2.248-1.549.896 0 1.549.896 1.636 2.248.089 1.352.269 3.351.269 3.351z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


