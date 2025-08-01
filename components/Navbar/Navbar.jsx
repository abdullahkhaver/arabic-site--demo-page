'use client';
import { useState } from 'react';
import { TreePine, ChevronDown, Menu, X, Languages } from 'lucide-react';
import Image from 'next/image';
const Navbar = () => {
  const [language, setLanguage] = useState('ar');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);

  return (
    <nav className="bg-[#3A6351]/50 backdrop-blur-lg text-white w-full px-4 py-6 shadow-md fixed z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Centered navigation content */}
        <div className="flex items-center justify-center flex-1">
          {/* Left links with language selector integrated */}
          <div className="hidden md:flex items-center gap-6">
            {/* Language selector */}
            <div className="relative">
              <button
                className="flex items-center gap-1 bg-[#7A9083] hover:bg-[#7A9083]/80 rounded-md px-3 py-2 text-sm transition-colors"
                onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
                onBlur={() =>
                  setTimeout(() => setLanguageDropdownOpen(false), 200)
                }
              >
                <Languages className="w-4 h-4" />
                <span>{language === 'ar' ? 'Ar' : 'En'}</span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform ${
                    languageDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {languageDropdownOpen && (
                <div className="absolute right-0 mt-2 bg-[#3A6351] shadow-lg rounded-md min-w-[100px] z-50">
                  <button
                    onClick={() => {
                      setLanguage('ar');
                      setLanguageDropdownOpen(false);
                    }}
                    className="w-full px-4 py-2 text-right hover:bg-[#2d4e3f] transition-colors flex items-center justify-end gap-2"
                  >
                    <span>العربية</span>
                    {language === 'ar' && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('en');
                      setLanguageDropdownOpen(false);
                    }}
                    className="w-full px-4 py-2 text-right hover:bg-[#2d4e3f] transition-colors flex items-center justify-end gap-2"
                  >
                    <span>English</span>
                    {language === 'en' && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Navigation links */}
            <a
              href="#"
              className="hover:text-gray-200 transition-colors px-3 py-1"
            >
              الرئيسية
            </a>
            <a
              href="#"
              className="hover:text-gray-200 transition-colors px-3 py-1"
            >
              الخدمات
            </a>
            <a
              href="#"
              className="hover:text-gray-200 transition-colors px-3 py-1"
            >
              من نحن
            </a>
          </div>

          {/* Center logo */}
          {/* Center logo image */}
          <div className="flex items-center justify-center mx-4 w-12 h-12 relative">
            <Image
              src="/logo.png"
              alt="شعار الشركة"
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Right links */}
          <div className="hidden md:flex gap-4 items-center">
            <a
              href="#"
              className="hover:text-gray-200 transition-colors px-3 py-1"
            >
              اتصل بنا
            </a>
            <a
              href="#"
              className="hover:text-gray-200 transition-colors px-3 py-1"
            >
              المدونة
            </a>
            <a
              href="#"
              className="hover:text-gray-200 transition-colors px-3 py-1"
            >
              الدعم
            </a>
          </div>
        </div>

        {/* Empty div to balance the layout */}
        <div className="hidden md:block w-[72px]"></div>

        {/* Mobile menu - shown when toggled */}
        {mobileMenuOpen && (
          <div className="absolute top-full right-0 left-0 bg-[#3A6351] shadow-lg rounded-b-lg md:hidden py-4 px-6">
            <div className="flex flex-col space-y-4">
              <a
                href="#"
                className="hover:text-gray-200 transition-colors py-2"
              >
                الرئيسية
              </a>
              <a
                href="#"
                className="hover:text-gray-200 transition-colors py-2"
              >
                الخدمات
              </a>
              <a
                href="#"
                className="hover:text-gray-200 transition-colors py-2"
              >
                من نحن
              </a>
              <a
                href="#"
                className="hover:text-gray-200 transition-colors py-2"
              >
                اتصل بنا
              </a>
              <a
                href="#"
                className="hover:text-gray-200 transition-colors py-2"
              >
                المدونة
              </a>
              <a
                href="#"
                className="hover:text-gray-200 transition-colors py-2"
              >
                الدعم
              </a>
              <div className="pt-2 border-t border-[#2d4e3f] flex gap-2">
                <button
                  onClick={() => setLanguage('ar')}
                  className={`px-4 py-2 rounded-md text-sm flex items-center gap-1 ${
                    language === 'ar' ? 'bg-[#2d4e3f]' : 'bg-gray-600/60'
                  }`}
                >
                  <Languages className="w-3 h-3" />
                  العربية
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-4 py-2 rounded-md text-sm flex items-center gap-1 ${
                    language === 'en' ? 'bg-[#2d4e3f]' : 'bg-gray-600/60'
                  }`}
                >
                  <Languages className="w-3 h-3" />
                  English
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
