import React from 'react';
import { useInView } from 'react-intersection-observer'; 

const Footer = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <footer
      ref={ref}
      className={`bg-blue-900 text-gray-300 transition-all duration-1000 ${inView ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="container mx-auto px-6 pt-24 pb-8">
        
        {/* بخش خبرنامه */}
        <div className="bg-blue-700 rounded-2xl p-8 md:p-12 mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">همین حالا به خبرنامه ما بپیوندید</h2>
          <p className="text-gray-400 mb-8">و از آخرین اخبار و تخفیف های ما با خبر شوید</p>
          <form className="flex flex-col sm:flex-row items-center justify-center max-w-lg mx-auto gap-3">
            <input 
              type="email" 
              placeholder="ایمیل خود را وارد کنید" 
              className="w-full bg-white text-black rounded-lg px-4 py-3 border border-zinc-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button 
              type="submit"
              className="w-full sm:w-auto bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors flex-shrink-0"
            >
              ثبت نام
            </button>
          </form>
        </div>

        {/* بخش اصلی لینک‌ها */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-right">
          
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4">کارساز</h3>
            <p className="text-white">
              پلتفرم هوشمند کاریابی و توسعه مسیر شغلی. ما به شما کمک می‌کنیم تا شغل رویایی خود را پیدا کرده و برای آن آماده شوید.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">دسترسی سریع</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-orange-400 transition-colors">خانه</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">درباره ما</a></li>
              <li><a href="#services" className="hover:text-orange-400 transition-colors">خدمات</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">تماس</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">خدمات ما</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-orange-400 transition-colors">کاریابی هوشمند</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">رزومه ساز</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">شبیه سازی مصاحبه</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">مشاوره شغلی</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">ارتباط با ما</h4>
            {/* تغییر justify-end به justify-start برای تراز راست در RTL */}
            <div className="flex justify-start gap-4 mt-2">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.212 3.791 4.649-.69.188-1.433.23-2.18.102.621 1.939 2.443 3.328 4.6 3.367-1.833 1.44-4.033 2.23-6.233 2.23-.424 0-.84-.025-1.25-.073 2.383 1.533 5.233 2.424 8.283 2.424 9.944 0 15.393-8.243 15.393-15.393 0-.235-.005-.468-.015-.702.94-.68 1.758-1.528 2.4-2.493z" /></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.359 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.359-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.359-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44c.001-.795-.644-1.44-1.441-1.44z" /></svg>
              </a>
            </div>
          </div>
        </div>

        {/* خط جداکننده و کپی‌رایت */}
        <div className="mt-12 pt-8 border-t border-zinc-700 text-center">
          <p className="text-white text-sm">© 1404 کارساز. تمام حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
