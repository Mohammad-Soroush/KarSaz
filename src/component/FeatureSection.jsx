import { motion } from 'framer-motion';

const features = [
  { title: "تحلیل رزومه با AI", desc: "رزومه شما در چند ثانیه تحلیل و سطح‌بندی می‌شود", icon: "FileText" },
  { title: "اتاق متاورسی", desc: "فضای کاری سه‌بعدی شخصی‌سازی‌شده برای شما", icon: "Globe" },
  { title: "مسیر یادگیری شخصی", desc: "برنامه آموزشی دقیق بر اساس سطح و هدف شما", icon: "Target" },
  { title: "پروژه واقعی", desc: "شروع کار با پروژه‌های واقعی از روز اول", icon: "Briefcase" },
];

export default function FeatureSection() {
  return (
    <section className="py-20 px-4 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-persian-blue to-warm-gold bg-clip-text text-transparent"
        >
          چرا کارساز؟
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(30,58,138,0.15)" }}
              className="bg-white rounded-2xl p-8 text-center shadow-lg border border-persian-blue/10 hover:border-persian-blue/30 transition-all"
            >
              <div className="w-16 h-16 bg-persian-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                {feature.icon === "FileText" && <svg className="w-8 h-8 text-persian-blue" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4h12v2H4V4zm0 4h12v2H4V8zm0 4h8v2H4v-2z"/></svg>}
                {feature.icon === "Globe" && <svg className="w-8 h-8 text-persian-blue" fill="currentColor" viewBox="0 0 20 20"><path d="M10 20a10 10 0 110-20 10 10 0 010 20zm0-18a8 8 0 100 16 8 8 0 000-16z"/></svg>}
                {feature.icon === "Target" && <svg className="w-8 h-8 text-persian-blue" fill="currentColor" viewBox="0 0 20 20"><path d="M10 20a10 10 0 110-20 10 10 0 010 20zm0-18a8 8 0 100 16 8 8 0 000-16zm0 12a4 4 0 110-8 4 4 0 010 8z"/></svg>}
                {feature.icon === "Briefcase" && <svg className="w-8 h-8 text-persian-blue" fill="currentColor" viewBox="0 0 20 20"><path d="M6 2h8l2 4h-12l2-4zm-2 6h12v10h-12v-10z"/></svg>}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-warm-gray text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}