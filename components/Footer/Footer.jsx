'use client';

import Image from 'next/image';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer
      className="relative text-white py-16 px-6 md:px-12 overflow-hidden"
      dir="rtl"
    >
      {/* Tree background image */}
      <div
        className="absolute inset-0 bg-repeat opacity-10 z-0"
        style={{ backgroundImage: "url('/tree.png')" }}
      ></div>

      {/* Green overlay */}
      <div className="absolute inset-0 bg-[#3A6351] opacity-70 z-0"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Right: Logo + Company Info */}
        <div className="flex flex-col items-center md:items-end space-y-4 text-center md:text-right">
          <div className="w-24 h-24 relative">
            <Image src="/logo.png" alt="شجرة" fill className="object-contain" />
          </div>
          <h3 className="font-changa text-xl mt-2 text-white">شركة خفر</h3>
          <p className="text-sm text-white leading-relaxed">
            نحن نقدم حلولاً تقنية مخصصة لاحتياجاتك الرقمية.
            <br />
            هدفنا هو تمكين الشركات من خلال التكنولوجيا.
          </p>
        </div>

        {/* Center: Navigation Links */}
        <div className="flex flex-wrap justify-center gap-8 text-center md:text-right md:justify-center">
          <div className="flex flex-col space-y-2 min-w-[120px]">
            <a href="#" className="text-sm hover:underline">
              الرئيسية
            </a>
            <a href="#" className="text-sm hover:underline">
              الخدمات
            </a>
            <a href="#" className="text-sm hover:underline">
              عن الشركة
            </a>
            <a href="#" className="text-sm hover:underline">
              المدونة
            </a>
          </div>
          <div className="flex flex-col space-y-2 min-w-[120px]">
            <a href="#" className="text-sm hover:underline">
              الأسئلة الشائعة
            </a>
            <a href="#" className="text-sm hover:underline">
              التوظيف
            </a>
            <a href="#" className="text-sm hover:underline">
              الخصوصية
            </a>
            <a href="#" className="text-sm hover:underline">
              تواصل معنا
            </a>
          </div>
        </div>

        {/* Left: Social Media */}
        <div className="flex flex-col items-center md:items-start space-y-4 text-center md:text-left">
          <h4 className="font-changa text-lg text-white">ابقَ على تواصل</h4>
          <p className="text-sm text-white leading-relaxed">
            تابعنا على مواقع التواصل الاجتماعي
            <br />
            للحصول على آخر التحديثات والعروض.
          </p>
          <div className="flex gap-4 justify-center md:justify-start mt-2 text-white">
            <a href="#" className="hover:text-black" aria-label="فيسبوك">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-black" aria-label="إنستغرام">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-black" aria-label="إكس - تويتر">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>

      <hr className="mt-12 w-full border-gray-400 relative z-10" />

      {/* Copyright */}
      <div className="relative z-10 text-center text-sm text-white mt-6">
        &copy; {new Date().getFullYear()} جميع الحقوق محفوظة لشركة خفر
      </div>
    </footer>
  );
};

export default Footer;
