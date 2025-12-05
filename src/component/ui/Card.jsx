import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hover = true,
  gradient = false,
  ...props
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -8, scale: 1.02 } : {}}
      className={`
        bg-white/95 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-persian-blue/10
        ${gradient ? 'bg-gradient-to-br from-persian-blue/5 to-warm-gold/5' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}