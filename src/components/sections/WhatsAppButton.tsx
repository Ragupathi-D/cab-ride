import Image from "next/image";

export default function WhatsAppButton() {
  return (
    <div className="text-center px-4 sm:px-6 md:px-8 lg:px-10">
      <h3 className="text-[14px] sm:text-[16px] md:text-[15px] lg:text-[16px] font-semibold leading-[120%] sm:leading-[125%] text-[#221F1F] mb-2 sm:mb-3 md:mb-2 lg:mb-2.5 text-center px-2 sm:px-4" style={{ fontFamily: 'var(--font-manrope)' }}>
        If you want faster response
      </h3>
      <button className="cursor-pointer w-full max-w-[280px] sm:max-w-[320px] md:max-w-[340px] lg:max-w-[360px] mx-auto transition-transform hover:scale-105 active:scale-95">
        <Image 
          src="/Background1.png" 
          alt="WhatsApp icon" 
          width={400}
          height={76}
          className="object-contain mx-auto w-full h-auto"
          priority
        />
      </button>
    </div>
  );
}

