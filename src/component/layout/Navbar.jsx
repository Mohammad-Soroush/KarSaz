import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// کامپوننت لوگو
const Logo = () => (
  <div className="w-10 h-10 md:w-11 md:h-11 bg-[#2d3a4b] rounded-lg flex items-center justify-center p-1 flex-shrink-0">
    <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-5.176-5.97M15 21v-1a6 6 0 015.176-5.97m-3.203-8.653a4 4 0 11-5.292 0" /></svg>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // وضعیت باز/بسته بودن منوی موبایل

  return (
    <header dir="rtl" className="w-full bg-white/95 backdrop-blur-sm shadow-sm fixed top-0 left-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* === بخش لوگو و برند (همیشه قابل مشاهده) === */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3">
              <Logo />
              <span className="text-xl md:text-2xl font-bold text-gray-800">کارساز</span>
            </Link>
          </div>

          {/* === منوی دسکتاپ (در موبایل مخفی است) === */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              <li><Link to="/" className="text-gray-700 font-semibold hover:text-blue-600 transition-colors">خانه</Link></li>
              <li><Link to="/about" className="text-gray-700 font-semibold hover:text-blue-600 transition-colors">درباره ما</Link></li>
              <li><Link to="/services" className="text-gray-700 font-semibold hover:text-blue-600 transition-colors">خدمات</Link></li>
              <li><Link to="/contact" className="text-gray-700 font-semibold hover:text-blue-600 transition-colors">تماس</Link></li>
            </ul>
          </nav>

          {/* === دکمه‌های ورود/ثبت‌نام دسکتاپ (در موبایل مخفی است) === */}
          <div className="hidden md:flex items-center gap-6">
            <div className="w-px h-8 bg-gray-200"></div>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-gray-700 font-semibold hover:text-blue-600 transition-colors">
                ورود
              </Link>
              <Link to="/signup" className="bg-orange-500 text-white font-semibold px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors shadow-md hover:shadow-lg">
                ثبت نام
              </Link>
            </div>
          </div>

          {/* === دکمه همبرگری موبایل (فقط در موبایل دیده می‌شود) === */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none p-2"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* === منوی کشویی موبایل === */}
      {/* این بخش فقط وقتی isOpen true باشد نمایش داده می‌شود */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 bg-white border-t border-gray-100 shadow-lg">
          <ul className="space-y-2">
            <li>
              <Link to="/" onClick={() => setIsOpen(false)} className="block w-full text-right px-4 py-3 text-gray-700 font-semibold hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                خانه
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={() => setIsOpen(false)} className="block w-full text-right px-4 py-3 text-gray-700 font-semibold hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                درباره ما
              </Link>
            </li>
            <li>
              <Link to="/services" onClick={() => setIsOpen(false)} className="block w-full text-right px-4 py-3 text-gray-700 font-semibold hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                خدمات
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="block w-full text-right px-4 py-3 text-gray-700 font-semibold hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                تماس
              </Link>
            </li>
          </ul>
          
          {/* دکمه‌های موبایل */}
          <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col gap-3 px-2">
            <Link 
              to="/login" 
              onClick={() => setIsOpen(false)}
              className="block w-full text-center text-gray-700 font-bold py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              ورود به حساب
            </Link>
            <Link 
              to="/signup" 
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors shadow-md"
            >
              ثبت نام رایگان
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
