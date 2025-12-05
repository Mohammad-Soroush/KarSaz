import { useState } from 'react';
import Navbar from '../component/layout/Navbar';
import Footer from '../component/layout/Footer';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('پیام شما با موفقیت ارسال شد! کمتر از ۲۴ ساعت پاسخ می‌دهیم');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <>
      <Navbar />
      <div className="pt-24 min-h-screen bg-soft-cream">
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-persian-blue to-warm-gold bg-clip-text text-transparent">
              تماس با ما
            </h1>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-8">ارسال پیام</h2>
                <form onSubmit={handleSubmit} className="space-y-6"/>
                  <input
                  type="text"
                  placeholder="نام و نام خانوادگی"
                  required
                  className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-persian-blue focus:outline-none transition"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="ایمیل"
                  required
                  className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-persian-blue focus:outline-none"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
                <textarea
                  placeholder="پیام شما..."
                  rows="6"
                  required
                  className="w-full px-6 py-4 rounded-xl border border-gray-300 focus:border-persian-blue focus:outline-none"
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                />
                <button type="submit" className="w-full bg-persian-blue text-white py-4 rounded-xl font-bold hover:bg-persian-blue/90 transition">
                  ارسال پیام
                </button>
              </div>

              <div className="space-y-8">
                <div className="bg-white rounded-2xl p-8 shadow-xl">
                  <h3 className="text-2xl font-bold mb-4">اطلاعات تماس</h3>
                  <p>تهران، خیابان ولیعصر</p>
                  <p>پشتیبانی: support@karsaz.ir</p>
                  <p>همکاری: partnership@karsaz.ir</p>
                  <p>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}