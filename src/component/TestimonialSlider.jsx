import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';

const testimonials = [
  { name: "سارا احمدی", role: "طراح UI/UX", text: "کارساز مسیر شغلی من رو کاملاً تغییر داد. الان توی یه شرکت معتبر کار می‌کنم!" },
  { name: "محمد رضایی", role: "توسعه‌دهنده فرانت‌اند", text: "از صفر شروع کردم و الان پروژه‌های واقعی می‌گیرم. ممنون کارساز!" },
  { name: "نیما کریمی", role: "فریلنسر گرافیک", text: "اتاق متاورسی خیلی جذابه! انگار واقعاً توی یه استودیو حرفه‌ای هستم." },
];

export default function TestimonialSlider() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-soft-cream to-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-persian-blue to-warm-gold bg-clip-text text-transparent">
          نظرات کاربران کارساز
        </h2>

        <Splide
          options={{
            type: 'loop',
            perPage: 1,
            autoplay: true,
            interval: 6000,
            pauseOnHover: true,
            arrows: false,
            pagination: true,
          }}
          aria-label="نظرات کاربران"
        >
          {testimonials.map((t, i) => (
            <SplideSlide key={i}>
              <div className="bg-white rounded-3xl p-12 shadow-2xl max-w-3xl mx-auto text-center">
                <p className="text-2xl text-warm-gray leading-relaxed mb-8">"{t.text}"</p>
                <div>
                  <div className="w-20 h-20 bg-persian-blue/20 rounded-full mx-auto mb-4"></div>
                  <h4 className="text-xl font-bold">{t.name}</h4>
                  <p className="text-warm-gray">{t.role}</p>
                </div>
              </div>
            </SplideSlide>
          ))}
        </Splide>
      </div>
    </section>
  );
}