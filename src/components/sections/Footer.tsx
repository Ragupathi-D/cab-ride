export default function Footer() {
  return (
    <footer className="w-full relative z-10 mt-auto">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-[100px] pt-2 sm:pt-3 md:pt-1 lg:pt-1.5 pb-2 sm:pb-3 md:pb-1 lg:pb-1.5">
        <div className="flex justify-center items-center">
          {/* Copyright Text */}
          <p 
            style={{
              fontFamily: 'Manrope, sans-serif',
              fontWeight: 400,
              fontStyle: 'Regular',
              color: '#888E9E',
              fontSize: '12px',
              letterSpacing: '0%',
            }}
            className="text-center text-[11px] sm:text-[13px] md:text-[14px] leading-relaxed px-2 sm:px-4"
          >
            © 2025 by Tenride. All Rights Reserved. Trade name: Tenride Legal name: Gotenride PVT LTD
          </p>
        </div>
      </div>
    </footer>
  );
}

