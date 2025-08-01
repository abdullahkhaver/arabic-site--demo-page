'use client';
import Image from 'next/image';

const Hero = () => {
  return (
    <div
      className="relative text-gray-100 "
      dir="rtl"
    >
      {/* Hero Banner */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <Image
          src="/banner.jpg"
          alt="مرحبا بك"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
        />
        <div className="absolute inset-0 bg-[#3A6351]/40 flex items-center flex-col justify-center text-center px-4">
          <h1 className="font-changa text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6">
            مرحبا بك
          </h1>
          <h2 className="font-changa text-xl md:text-2xl lg:text-3xl text-white max-w-2xl leading-relaxed">
            مرحبا بك | في عالم
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Hero;
