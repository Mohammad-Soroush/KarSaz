import React from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100" dir="rtl">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">ساخت حساب کاربری 🚀</h2>
          <p className="text-gray-500">به جمع ما بپیوندید و مسیر شغلی خود را بسازید</p>
        </div>

        <form className="space-y-5">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
              نام و نام خانوادگی
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-orange-500 focus:bg-white focus:outline-none transition-colors"
              placeholder="علی رضایی"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              ایمیل
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-orange-500 focus:bg-white focus:outline-none transition-colors"
              placeholder="example@email.com"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              رمز عبور
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-orange-500 focus:bg-white focus:outline-none transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-600 transition duration-300 transform hover:scale-[1.02]"
          >
            ثبت‌نام
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            قبلاً ثبت‌نام کرده‌اید؟{' '}
            <Link to="/login" className="text-orange-600 font-bold hover:underline">
              وارد شوید
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
