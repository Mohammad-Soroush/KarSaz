import React from 'react';
import Navbar from '../component/layout/Navbar';
import Footer from '../component/layout/Footer';

const Contact = () => {
  return (
    <div dir="rtl" className="bg-gray-50 min-h-screen">
      <Navbar />
      
      <div className="bg-blue-900 text-white pt-32 pb-20 text-center">
        <h1 className="text-4xl font-bold mb-4">تماس با ما</h1>
        <p className="text-blue-200">مشتاق شنیدن نظرات و پیشنهادات شما هستیم</p>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* اطلاعات تماس */}
          <div className="bg-white p-8 rounded-2xl shadow-lg h-fit">
            <h3 className="text-2xl font-bold text-gray-800 mb-8">اطلاعات تماس</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-700">آدرس دفتر مرکزی</h4>
                  <p className="text-gray-500 mt-1">تهران، میدان آزادی، خیابان آزادی، پلاک ۱۱۰، ساختمان کارساز</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg text-orange-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-700">تلفن پشتیبانی</h4>
                  <p className="text-gray-500 mt-1">۰۲۱-۱۲۳۴۵۶۷۸</p>
                  <p className="text-gray-500">شنبه تا چهارشنبه، ۹ صبح تا ۵ عصر</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg text-green-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-700">ایمیل</h4>
                  <p className="text-gray-500 mt-1">info@karsaz.ir</p>
                  <p className="text-gray-500">support@karsaz.ir</p>
                </div>
              </div>
            </div>
          </div>

          {/* فرم تماس */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">ارسال پیام</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2 text-sm">نام و نام خانوادگی</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 text-sm">ایمیل</label>
                <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 text-sm">متن پیام</label>
                <textarea rows="4" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"></textarea>
              </div>
              <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
                ارسال پیام
              </button>
            </form>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
