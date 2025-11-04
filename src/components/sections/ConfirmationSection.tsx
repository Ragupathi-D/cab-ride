import Image from "next/image";

export default function ConfirmationSection() {
  return (
    <div className="text-center max-w-2xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
      {/* Icon */}
      <div className="flex justify-center mb-2 sm:mb-3 md:mb-2 lg:mb-2.5">
        <Image 
          src="/Component-1.png" 
          alt="Confirmation icon" 
          width={85}
          height={85}
          priority
          className="object-contain w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] md:w-[75px] md:h-[75px] lg:w-[80px] lg:h-[80px]"
        />
      </div>

      {/* Main heading */}
      <h2 className="text-[20px] sm:text-[24px] md:text-[24px] lg:text-[26px] font-bold leading-[120%] sm:leading-[125%] text-[#221F1F] mb-2 sm:mb-3 md:mb-2 lg:mb-2.5 px-2 sm:px-4" style={{ fontFamily: 'var(--font-manrope)' }}>
        We got your details!
      </h2>

      {/* Description */}
      <p className="text-[13px] sm:text-[15px] md:text-[15px] lg:text-[16px] font-normal leading-[18px] sm:leading-[20px] md:leading-[20px] lg:leading-[22px] text-[#323741] text-center px-2 sm:px-3 md:px-4" style={{ fontFamily: 'var(--font-manrope)' }}>
        Our travel expert will contact you within{" "}
        <span className="font-semibold">30 minutes</span> to understand your 
        requirements and provide you with the{" "}
        <span className="font-semibold">best-tailored quotation</span> for your trip.
      </p>
    </div>
  );
}

