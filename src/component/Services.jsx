import React from 'react';
import Navbar from '../component/layout/Navbar';
import Footer from '../component/layout/Footer';

const ServiceCard = ({ title, desc, iconColor, iconPath }) => (
  <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-gray-100">
    <div className={`w-14 h-14 ${iconColor} rounded-xl flex items-center justify-center mb-6`}>
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">{iconPath}</svg>
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
    <p className="text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

const Services = () => {
  return (
    <div dir="rtl" className="bg-gray-50 min-h-screen">
      <Navbar />
      
      <div className="bg-blue-900 text-white pt-32 pb-20 text-center">
        <h1 className="text-4xl font-bold mb-4">خدمات کارساز</h1>
        <p className="text-blue-200">راهکارهای جامع برای پیشرفت شغلی شما</p>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <ServiceCard 
            title="کاریابی هوشمند"
            desc="سیستم هوشمند ما رزومه شما را با هزاران آگهی شغلی تطبیق می‌دهد تا بهترین گزینه‌ها را که با مهارت‌های شما همخوانی دارند، پیدا کنید."
            iconColor="bg-blue-500"
            iconPath={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />}
          />

          <ServiceCard 
            title="رزومه‌ساز آنلاین"
            desc="با قالب‌های استاندارد و حرفه‌ای ما، رزومه‌ای بسازید که توجه هر کارفرمایی را جلب کند. خروجی PDF با کیفیت بالا دریافت کنید."
            iconColor="bg-green-500"
            iconPath={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />}
          />

          <ServiceCard 
            title="شبیه‌ساز مصاحبه"
            desc="با هوش مصنوعی تمرین کنید! سوالات متداول و تخصصی رشته خود را پاسخ دهید و بازخورد فوری برای بهبود عملکرد خود دریافت کنید."
            iconColor="bg-orange-500"
            iconPath={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />}
          />

          <ServiceCard 
            title="تست‌های شخصیت‌شناسی"
            desc="با انجام تست‌های معتبر (MBTI, DISC)، مسیر شغلی متناسب با روحیات و استعدادهای ذاتی خود را کشف کنید."
            iconColor="bg-purple-500"
            iconPath={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
          />

          <ServiceCard 
            title="کوچینگ و مشاوره"
            desc="جلسات اختصاصی با مشاوران مجرب برای برنامه‌ریزی مسیر شغلی، تغییر شغل و حل چالش‌های محیط کار."
            iconColor="bg-red-500"
            iconPath={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />}
          />

          <ServiceCard 
            title="دسترسی به دوره ها"
            desc="مجموعه‌ای از دوره‌های آموزشی مهارتی برای ارتقای سطح دانش و افزایش شانس استخدام شما."
            iconColor="bg-teal-500"
            iconPath={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />}
          />

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
