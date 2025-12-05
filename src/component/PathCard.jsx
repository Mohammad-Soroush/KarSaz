import { motion } from 'framer-motion';

export default function PathCard({ title, desc, icon, color, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`bg-white/95 backdrop-blur rounded-2xl p-8 border-2 ${color} cursor-pointer shadow-lg hover:shadow-2xl transition-all`}
    >
      <div className="text-center">
        <div className={`w-20 h-20 ${color === 'border-persian-blue' ? 'bg-persian-blue/10' : 'bg-warm-gold/10'} rounded-full flex items-center justify-center mx-auto mb-6`}>
          {icon}
        </div>
        <h3 className={`text-2xl font-bold mb-4 ${color === 'border-persian-blue' ? 'text-persian-blue' : 'text-warm-gold'}`}>
          {title}
        </h3>
        <p className="text-warm-gray mb-6">{desc}</p>
        <ul className="text-sm text-gray-600 space-y-2">
          <li>• تحلیل رزومه با AI</li>
          <li>• ورود مستقیم به پروژه</li>
          <li>• اتاق متاورسی</li>
        </ul>
      </div>
    </motion.div>
  );
}