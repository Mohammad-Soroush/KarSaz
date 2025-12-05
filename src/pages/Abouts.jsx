import Navbar from '../component/layout/Navbar';
import Footer from '../component/layout/Footer';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen bg-gradient-to-b from-soft-cream to-white">
        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold mb-8"
            >
              <span className="bg-gradient-to-r from-persian-blue to-warm-gold bg-clip-text text-transparent">
                درباره کارساز
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-warm-gray max-w-3xl mx-auto leading-relaxed"
            >
              کارساز اولین پلتفرم هوشمند مسیر شغلی در ایران است که با ترکیب هوش مصنوعی پیشرفته، 
              روانشناسی شغلی و فناوری متاورس، به شما کمک می‌کند تا دقیق‌ترین و شخصی‌سازی‌شده‌ترین 
              مسیر حرفه‌ای خود را کشف کنید — چه با تجربه باشید و چه تازه می‌خواهید شروع کنید.
            </motion.p>
          </div>
        </section>

        <section className="py-20 px-4 bg-persian-blue/5">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
            <motion.div whileHover={{ y: -10 }} className="bg-white rounded-2xl p-8 text-center shadow-xl">
              <div className="w-20 h-20 bg-persian-blue/10 rounded-full mx-auto mb-6 flex items-center justify-center">
                <svg className="w-10 h-10 text-persian-blue" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1h14z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-persian-blue">هزار+ کاربر فعال</h3>
              <p className="mt-4 text-warm-gray">تا امروز بیش از ۱۲,۰۰۰ نفر مسیر شغلی خود را با کارساز پیدا کرده‌اند</p>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="bg-white rounded-2xl p-8 text-center shadow-xl">
              <div className="w-20 h-20 bg-warm-gold/10 rounded-full mx-auto mb-6 flex items-center justify-center">
                <svg className="w-10 h-10 text-warm-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 10-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-warm-gold">دقت ۹۲٪</h3>
              <p className="mt-4 text-warm-gray">الگوریتم هوش مصنوعی ما در پیش‌بینی مسیر شغلی موفق بیش از ۹۲٪ دقت دارد</p>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="bg-white rounded-2xl p-8 text-center shadow-xl">
              <div className="w-20 h-20 bg-sage-green/10 rounded-full mx-auto mb-6 flex items-center justify-center">
                <svg className="w-10 h-10 text-sage-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zM7 7a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-sage-green">همکاری با ۱۵۰+ شرکت</h3>
              <p className="mt-4 text-warm-gray">کاربران ما مستقیماً به فرصت‌های شغلی واقعی متصل می‌شوند</p>
            </motion.div>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-12">تیم ما</h2>
            <div className="grid md:grid-cols-3 gap-10">
              {/* Repeat for team members */}
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <img src="/team-1.jpg" alt="تیم" className="w-32 h-32 rounded-full mx-auto mb-6 object-cover" />
                <h4 className="text-xl font-bold">دکتر علی رضایی</h4>
                <p className="text-warm-gold">بنیان‌گذار و مدیرعامل</p>
              </div>
              {/* Add more... */}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}