import React from 'react';
import { Link } from 'react-router-dom'; // برای جابجایی بین صفحات

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100" dir="rtl">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">خوش‌آمدید 👋</h2>
          <p className="text-gray-500">لطفاً وارد حساب کاربری خود شوید</p>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              ایمیل
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:bg-white focus:outline-none transition-colors"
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
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:bg-white focus:outline-none transition-colors"
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600 transition duration-150 ease-in-out" />
              <span className="mr-2 text-sm text-gray-600">مرا به خاطر بسپار</span>
            </label>
            <a href="#" className="text-sm text-blue-600 hover:underline">فراموشی رمز؟</a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-300 transform hover:scale-[1.02]"
          >
            ورود
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            حساب کاربری ندارید؟{' '}
            <Link to="/signup" className="text-blue-600 font-bold hover:underline">
              ثبت‌نام کنید
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
