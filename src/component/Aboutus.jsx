import React from 'react';
import Navbar from '../component/layout/Navbar';
import Footer from '../component/layout/Footer';

const About = () => {
  return (
    <div dir="rtl" className="bg-gray-50 min-h-screen">
      <Navbar />
      
      {/* هدر صفحه */}
      <div className="bg-blue-900 text-white pt-32 pb-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">درباره کارساز</h1>
        <p className="text-lg text-blue-200 max-w-2xl mx-auto px-6">
          ما پلی هستیم میان استعدادهای درخشان و فرصت‌های شغلی بی‌نظیر. هدف ما توانمندسازی شما برای ساختن آینده‌ای روشن است.
        </p>
      </div>

      {/* محتوای اصلی */}
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070" 
              alt="Our Team" 
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
          <div className="md:w-1/2 text-right">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">داستان ما</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              کارساز در سال ۱۴۰۳ با یک ایده ساده شروع شد: "چگونه می‌توان فرآیند کاریابی را هوشمندتر، سریع‌تر و عادلانه‌تر کرد؟" 
              ما تیمی از متخصصان تکنولوژی، روانشناسی و منابع انسانی هستیم که گرد هم آمده‌ایم تا ابزارهایی بسازیم که نه تنها شغل پیدا کنند، بلکه مسیر شغلی بسازند.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <span className="block text-3xl font-bold text-blue-600 mb-1">+۵۰ هزار</span>
                <span className="text-sm text-gray-500">کاربر فعال</span>
              </div>
              <div className="text-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <span className="block text-3xl font-bold text-orange-500 mb-1">+۱۰ هزار</span>
                <span className="text-sm text-gray-500">استخدام موفق</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
