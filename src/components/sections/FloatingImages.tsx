import Image from "next/image";

export default function FloatingImages() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 w-full h-full overflow-hidden">
      {/* Left side banner */}
      <Image
        src="/banner1.svg"
        alt="Decorative banner with avatars"
        fill
        priority
        sizes="(max-width: 640px) 0px, (max-width: 768px) 150px, (max-width: 1024px) 200px, (max-width: 1280px) 250px, 300px"
        className="object-contain opacity-30 sm:opacity-40 md:opacity-50 lg:opacity-60 xl:opacity-70 hidden sm:block"
        style={{
          objectFit: 'contain',
          objectPosition: '0% center',
          left: 0,
          top: 0,
        }}
      />
      
      {/* Right side banner */}
      <Image
        src="/banner2.svg"
        alt="Decorative banner"
        fill
        priority
        sizes="(max-width: 640px) 0px, (max-width: 768px) 150px, (max-width: 1024px) 200px, (max-width: 1280px) 250px, 300px"
        className="object-contain opacity-30 sm:opacity-40 md:opacity-50 lg:opacity-60 xl:opacity-70 hidden sm:block"
        style={{
          objectFit: 'contain',
          objectPosition: '100% center',
          right: 0,
          top: 0,
        }}
      />
    </div>
  );
}

