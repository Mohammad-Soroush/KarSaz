import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Hero({ onStartClick }) {
  const [text, setText] = useState('');
  const fullText = 'هوشمند مسیر شغلی شماست';

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setText(prev => prev + fullText[i]);
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="pt-32 pb-20 px-4 text-center min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-persian-blue/5 via-soft-cream to-warm-gold/5">
      <div className="absolute inset-0 bg-gradient-to-t from-persian-blue/10 to-transparent pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 max-w-5xl mx-auto"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="block bg-gradient-to-r from-persian-blue to-warm-gold bg-clip-text text-transparent">
            کارساز
          </span>
          <span className="block text-4xl md:text-6xl mt-4 text-gray-800">
            {text}
            <span className="inline-block w-1 h-10 bg-persian-blue ml-1 animate-pulse">|</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-xl md:text-2xl text-warm-gray mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          با هوش مصنوعی پیشرفته و فناوری متاورس، مسیر شغلی ایده‌آل خود را کشف کنید
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, type: "spring", stiffness: 100 }}
        >
          <button
            onClick={onStartClick}
            className="bg-gradient-to-r from-persian-blue to-warm-gold text-white px-12 py-5 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-warm-gold/30 transform hover:scale-105 transition-all duration-300"
          >
            همین حالا شروع کنید
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}