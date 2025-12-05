import Navbar from '../component/layout/Navbar';
import Footer from '../component/layout/Footer';
import { motion } from 'framer-motion';

export default function Services() {
  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen">
        <section className="py-20 px-4 text-center bg-gradient-to-b from-persian-blue/5 to-soft-cream">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-8"
          >
            <span className="bg-gradient-to-r from-persian-blue to-warm-gold bg-clip-text text-transparent">
              خدمات کارساز
            </span>
          </motion.h1>
          <p className="text-xl text-warm-gray max-w-3xl mx-auto">
            دو مسیر کاملاً متفاوت برای دو نوع کاربر کاملاً متفاوت
          </p>
        </section>

        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-3xl p-12 shadow-2xl border border-persian-blue/10">
              <div className="text-persian-blue text-6xl mb-8">FastTrack</div>
              <h3 className="text-3xl font-bold mb-6">مسیر سریع — برای حرفه‌ای‌ها</h3>
              <ul className="space-y-4 text-lg">
                <li>تحلیل هوشمند رزومه در ۳۰ ثانیه</li>
                <li>تطبیق دقیق با پروژه‌های واقعی</li>
                <li>اتاق متاورسی اختصاصی با ابزارهای حرفه‌ای</li>
                <li>امتیازدهی و فیدبک لحظه‌ای</li>
              </ul>
              <button className="mt-8 bg-persian-blue text-white px-8 py-4 rounded-xl font-bold hover:bg-persian-blue/90">
                شروع مسیر سریع
              </button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-3xl p-12 shadow-2xl border border-warm-gold/20">
              <div className="text-warm-gold text-6xl mb-8">Discovery</div>
              <h3 className="text-3xl font-bold mb-6">مسیر کشف — برای تازه‌کارها</h3>
              <ul className="space-y-4 text-lg">
                <li>تست روانشناسی شغلی علمی</li>
                <li>برنامه آموزشی شخصی‌سازی شده ۹۰ روزه</li>
                <li>اتاق متاورسی آموزشی با مربی مجازی</li>
                <li>پروژه‌های واقعی از روز اول</li>
              </ul>
              <button className="mt-8 bg-warm-gold text-white px-8 py-4 rounded-xl font-bold hover:bg-warm-gold/90">
                شروع مسیر کشف
              </button>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-persian-blue text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-12">پلن‌های قیمت‌گذاری</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Pricing cards */}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}