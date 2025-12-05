import { cn } from '../../lib/utils'; // optional: create this helper

export default function Button({
  children,
  variant = 'primary',
  size = 'lg',
  className = '',
  ...props
}) {
  const variants = {
    primary: 'bg-persian-blue hover:bg-persian-blue/90 text-white',
    gold: 'bg-warm-gold hover:bg-warm-gold/90 text-white',
    outline: 'border-2 border-persian-blue text-persian-blue hover:bg-persian-blue hover:text-white',
    ghost: 'text-persian-blue hover:bg-persian-blue/10',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg font-bold',
  };

  return (
    <button
      className={cn(
        'rounded-xl font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}