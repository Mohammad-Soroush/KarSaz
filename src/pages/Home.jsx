import React, { useState, useEffect } from 'react';
import Navbar from '../component/layout/Navbar'; 
import Footer from '../component/layout/Footer';
import { useInView } from 'react-intersection-observer'; 
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

// =================================================================================
// کامپوننت‌های کمکی
// =================================================================================

const DownArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" /></svg>
);

const TestimonialCard = ({ user, quote }) => {
  return (
    <div className="w-full bg-white rounded-2xl shadow-lg overflow-hidden h-full flex flex-col">
      <div className="relative">
        <img src={user.image} alt={user.name} className="w-full h-56 object-cover"/>
        <div className="absolute bottom-0 left-0 w-full text-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#ffffff" fillOpacity="1" d="M0,192L48,176C96,160,192,128,288,128C384,128,480,160,576,192C672,224,768,256,864,240C960,224,1056,160,1152,149.3C1248,139,1344,181,1392,202.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg></div>
      </div>
      <div className="p-8 -mt-10 relative z-10 flex flex-col flex-grow">
        <p className="text-gray-600 mb-6 flex-grow">{quote}</p>
        <div className="flex items-center gap-4">
          <img src={user.image} alt={user.name} className="w-14 h-14 rounded-full border-2 border-white shadow-md"/>
          <div><p className="font-bold text-gray-800 text-right">{user.name}</p><p className="text-sm text-gray-500 text-right">{user.role}</p></div>
        </div>
      </div>
    </div>
  );
};

const AccordionItem = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-4">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-right">
        <span className="text-lg font-semibold text-gray-800">{title}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}><svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 mt-4' : 'max-h-0'}`}><p className="text-gray-600 pr-2">{children}</p></div>
    </div>
  );
};

// --- مودال‌های ResumeModal و DiscoveryModal (بدون تغییر) ---
const ResumeModal = ({ isOpen, onClose }) => {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [interviewEnabled, setInterviewEnabled] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setInterviewEnabled(false);
    }
  };

  const handleAnalyze = () => {
    if (!file) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      const isGood = Math.random() > 0.3;
      if (isGood) { setResult('good'); setInterviewEnabled(true); } 
      else { setResult('bad'); setInterviewEnabled(false); }
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/30 transition-all duration-300" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 left-4 text-gray-400 hover:text-gray-600"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
        <div className="text-center mb-6"><h3 className="text-2xl font-bold text-gray-800">تحلیل هوشمند رزومه</h3><p className="text-gray-500 mt-2">رزومه خود را آپلود کنید تا هوش مصنوعی آن را بررسی کند.</p></div>
        {!result && !analyzing && (
          <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer relative">
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
            <div className="text-blue-500 mb-2"><svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg></div>
            <p className="font-semibold text-blue-700">{file ? file.name : 'انتخاب فایل رزومه (PDF/Word)'}</p>
          </div>
        )}
        {analyzing && (<div className="text-center py-8"><div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div><p className="text-gray-600 animate-pulse">هوش مصنوعی در حال تحلیل رزومه شماست...</p></div>)}
        {result === 'good' && (<div className="text-center py-6"><div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg></div><h4 className="text-xl font-bold text-green-700 mb-2">رزومه شما عالی است!</h4><p className="text-gray-600 mb-6">تبریک! رزومه شما استاندارد است. حالا می‌توانید شبیه‌سازی مصاحبه را شروع کنید.</p><button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-green-200">شروع شبیه‌سازی مصاحبه</button></div>)}
        {result === 'bad' && (<div className="text-center py-6"><div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg></div><h4 className="text-xl font-bold text-red-700 mb-2">رزومه نیاز به اصلاح دارد</h4><p className="text-gray-600 mb-6">متاسفانه رزومه شما امتیاز کافی را نگرفت. پیشنهاد می‌کنیم از رزومه‌ساز ما استفاده کنید.</p><button onClick={() => { setFile(null); setResult(null); }} className="text-blue-600 hover:underline font-semibold">تلاش مجدد</button></div>)}
        {!result && !analyzing && (<button onClick={handleAnalyze} disabled={!file} className={`w-full mt-6 py-3 rounded-lg font-bold transition-all ${file ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>{file ? 'بررسی رزومه' : 'لطفا فایل را آپلود کنید'}</button>)}
      </div>
    </div>
  );
};

const DiscoveryModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 });

  const questions = [
    { id: 1, text: 'آیا از تعمیر وسایل یا کار با ابزار لذت می‌بری؟', type: 'R' },
    { id: 2, text: 'آیا حل مسائل پیچیده ریاضی یا علمی برایت جذاب است؟', type: 'I' },
    { id: 3, text: 'آیا دوست داری نقاشی کنی، ساز بزنی یا بنویسی؟', type: 'A' },
    { id: 4, text: 'آیا از کمک کردن به دیگران و آموزش دادن لذت می‌بری؟', type: 'S' },
    { id: 5, text: 'آیا دوست داری رهبر باشی و دیگران را متقاعد کنی؟', type: 'E' },
    { id: 6, text: 'آیا کار با اعداد، داده‌ها و جزئیات منظم را دوست داری؟', type: 'C' },
  ];

  const handleAnswer = (answer) => {
    if (answer) {
      const currentQ = questions[step - 1];
      setScores(prev => ({ ...prev, [currentQ.type]: prev[currentQ.type] + 1 }));
    }
    if (step < questions.length) { setStep(step + 1); } else { setStep(99); }
  };

  const getResult = () => {
    const maxType = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    switch (maxType) {
      case 'R': return { title: 'واقع‌گرا (Realistic)', job: 'مهندسی مکانیک، تکنسین، کشاورزی' };
      case 'I': return { title: 'جستجوگر (Investigative)', job: 'برنامه‌نویسی، پزشکی، پژوهشگری' };
      case 'A': return { title: 'هنری (Artistic)', job: 'گرافیک، نویسندگی، موسیقی، بازیگری' };
      case 'S': return { title: 'اجتماعی (Social)', job: 'معلمی، مشاوره، مددکاری، پرستاری' };
      case 'E': return { title: 'متهور (Enterprising)', job: 'مدیریت، فروش، بازاریابی، وکالت' };
      case 'C': return { title: 'قراردادی (Conventional)', job: 'حسابداری، بانکداری، امور اداری' };
      default: return { title: 'چند پتانسیلی', job: 'مدیریت پروژه، کارآفرینی' };
    }
  };

  const resetQuiz = () => { setStep(0); setScores({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }); };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/30 transition-all duration-300" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-fade-in-up min-h-[400px] flex flex-col justify-center" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 left-4 text-gray-400 hover:text-gray-600"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
        {step === 0 && (<div className="text-center"><div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6"><svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg></div><h3 className="text-2xl font-bold text-gray-800 mb-4">کشف شغل ایده‌آل</h3><p className="text-gray-600 mb-8">با پاسخ به ۶ سوال ساده، تیپ شخصیتی خود را بشناسید و شغل مناسبتان را پیدا کنید.</p><button onClick={() => setStep(1)} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-orange-200">شروع آزمون</button></div>)}
        {step > 0 && step <= questions.length && (<div className="text-center"><div className="mb-8"><span className="text-xs font-bold text-orange-500 tracking-widest uppercase">سوال {step} از {questions.length}</span><div className="w-full bg-gray-200 rounded-full h-2 mt-2"><div className="bg-orange-500 h-2 rounded-full transition-all duration-500" style={{ width: `${(step / questions.length) * 100}%` }}></div></div></div><h3 className="text-xl font-bold text-gray-800 mb-8 h-20 flex items-center justify-center">{questions[step - 1].text}</h3><div className="grid grid-cols-2 gap-4"><button onClick={() => handleAnswer(true)} className="bg-green-100 hover:bg-green-200 text-green-700 font-bold py-4 rounded-xl transition-colors flex flex-col items-center justify-center gap-2"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>بله</button><button onClick={() => handleAnswer(false)} className="bg-red-100 hover:bg-red-200 text-red-700 font-bold py-4 rounded-xl transition-colors flex flex-col items-center justify-center gap-2"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>خیر</button></div></div>)}
        {step === 99 && (<div className="text-center"><div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce"><svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div><h3 className="text-lg text-gray-500 mb-1">تیپ شخصیتی شما:</h3><h2 className="text-3xl font-bold text-blue-800 mb-6">{getResult().title}</h2><div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-8"><p className="text-sm text-gray-500 mb-2">مشاغل پیشنهادی:</p><p className="text-lg font-semibold text-gray-800">{getResult().job}</p></div><button onClick={onClose} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-blue-200 mb-3">پایان و بازگشت به خانه</button><button onClick={resetQuiz} className="text-gray-500 text-sm hover:underline">انجام مجدد آزمون</button></div>)}
      </div>
    </div>
  );
};


// =================================================================================
// کامپوننت اصلی Home
// =================================================================================

const Home = () => {
  const [text, setText] = useState('آینده حرفه ای');
  const phrases = ['آینده حرفه ای', 'مسیر شغلی شما'];
  
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isDiscoveryModalOpen, setIsDiscoveryModalOpen] = useState(false);

  const { ref: pathSectionRef, inView: pathSectionIsVisible } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: uniqueSectionRef, inView: uniqueSectionIsVisible } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: testimonialsRef, inView: testimonialsAreVisible } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: faqSectionRef, inView: faqSectionIsVisible } = useInView({ triggerOnce: true, threshold: 0.1 });

  const testimonials = [
    { name: 'سارا محمدی', role: 'طراح گرافیک', image: 'https://randomuser.me/api/portraits/women/44.jpg', quote: 'پلتفرم شما فوق‌العاده بود! با کمک ابزار رزومه‌ساز، بالاخره توانستم یک رزومه استاندارد و حرفه‌ای بسازم.' },
    { name: 'علی رضایی', role: 'توسعه‌دهنده نرم‌افزار', image: 'https://randomuser.me/api/portraits/men/32.jpg', quote: 'کاریابی هوشمند بهترین ویژگی بود. شغل‌هایی را به من پیشنهاد داد که خودم هرگز پیدا نمی‌کردم.' },
    { name: 'مریم احمدی', role: 'مدیر محصول', image: 'https://randomuser.me/api/portraits/women/68.jpg', quote: 'شبیه‌ساز مصاحبه اعتماد به نفس من را به شدت بالا برد. دیگر از مصاحبه‌های استرس‌زا نمی‌ترسم.' },
    { name: 'رضا قاسمی', role: 'تحلیلگر داده', image: 'https://randomuser.me/api/portraits/men/46.jpg', quote: 'مسیرهای شغلی پیشنهادی به من کمک کرد تا بفهمم چه گزینه‌های دیگری برای آینده‌ام وجود دارد.' },
  ];
  
  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;
    let timeoutId;
    const startAnimationTimeout = setTimeout(() => type(), 2000);
    const type = () => {
      const currentPhrase = phrases[phraseIndex];
      if (isDeleting) {
        setText(currentPhrase.substring(0, charIndex - 1));
        charIndex--;
        if (charIndex === 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; }
      } else {
        const nextPhrase = phrases[phraseIndex];
        setText(nextPhrase.substring(0, charIndex + 1));
        charIndex++;
        if (charIndex === nextPhrase.length) { isDeleting = true; timeoutId = setTimeout(() => type(), 2000); return; }
      }
      timeoutId = setTimeout(type, isDeleting ? 100 : 150);
    };
    return () => { clearTimeout(startAnimationTimeout); clearTimeout(timeoutId); };
  }, []);

  const handleScrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div dir="rtl">
      <Navbar />
      
      <ResumeModal isOpen={isResumeModalOpen} onClose={() => setIsResumeModalOpen(false)} />
      <DiscoveryModal isOpen={isDiscoveryModalOpen} onClose={() => setIsDiscoveryModalOpen(false)} />

      <section id="home" className="relative w-full h-screen bg-gradient-to-l from-cyan-500 to-blue-600 overflow-hidden">
        <div className="absolute top-20 right-1/4 w-16 h-16 bg-blue-400 rounded-full opacity-50"></div>
        <div className="absolute bottom-1/4 left-10 w-12 h-12 bg-green-400 rounded-full opacity-30"></div>
        <div className="absolute top-24 right-10 w-10 h-10 bg-orange-400 rounded-full opacity-70"></div>
        <div className="flex flex-col items-center justify-center w-full h-full z-10">
          <h1 className="text-6xl font-bold text-white mb-4 h-20 flex items-center">{text}<span className="inline-block w-1.5 h-16 ml-2 bg-white animate-pulse"></span></h1>
          <p className="text-white text-lg max-w-xl text-center mb-8">با هوش مصنوعی پیشرفته، مسیر شغلی مناسب خود را بیابید و به سرعت وارد بازار کار شوید</p>
          <div className="flex items-center gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">شروع سفر شغلی</button>
            <button className="border border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">مشاهده ویدیو معرفی</button>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer" onClick={handleScrollDown}><DownArrowIcon /></div>
        <div className="absolute bottom-5 right-5 bg-black text-white text-sm px-4 py-2 rounded-full flex items-center gap-2"><span>Kimi OK Computer</span><span className="font-bold">K</span></div>
      </section>

      <section id="choose-path" ref={pathSectionRef} className={`py-24 bg-orange-100 transition-all duration-1000 ease-in-out ${pathSectionIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16"><h2 className="text-4xl font-bold text-gray-800 mb-3">مسیر شغلی خود را انتخاب کنید</h2><p className="text-gray-500 max-w-2xl mx-auto">چه هدف مشخصی داشته باشید و چه در ابتدای راه باشید، ما به شما کمک می‌کنیم تا به مقصد برسید.</p></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="bg-blue-50/50 rounded-2xl border border-blue-200 p-8 flex flex-col hover:shadow-xl transition-shadow duration-300">
              <div className="mb-6"><img src="https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=2070" alt="Fast Path" className="rounded-lg w-full h-56 object-cover" /></div>
              <div className="text-right flex flex-col flex-grow">
                <h3 className="text-3xl font-bold text-gray-800 mb-2">مسیر سریع</h3>
                <p className="text-gray-500 mb-6">اگر رزومه آماده دارید</p>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-start gap-3"><div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg></div><span>بررسی هوشمند رزومه با AI</span></li>
                  <li className="flex items-start gap-3"><div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg></div><span>فعال‌سازی شبیه‌ساز مصاحبه در صورت تایید</span></li>
                </ul>
                <button onClick={() => setIsResumeModalOpen(true)} className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md shadow-blue-200">آپلود رزومه و بررسی</button>
              </div>
            </div>
            <div className="bg-orange-50/50 rounded-2xl border border-orange-200 p-8 flex flex-col hover:shadow-xl transition-shadow duration-300">
              <div className="mb-6"><img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2020" alt="Discovery Path" className="rounded-lg w-full h-56 object-cover" /></div>
              <div className="text-right flex flex-col flex-grow">
                <h3 className="text-3xl font-bold text-gray-800 mb-2">مسیر کشف</h3>
                <p className="text-gray-500 mb-6">اگر هنوز مسیر شغلی خود را پیدا نکرده‌اید</p>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-start gap-3"><div className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg></div><span>شناسایی استعدادها و علایق با آزمون‌های شخصیت‌شناسی</span></li><li className="flex items-start gap-3"><div className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg></div><span>پیشنهاد مشاغل متناسب با تیپ شخصیتی شما</span></li>
                </ul>
                <button onClick={() => setIsDiscoveryModalOpen(true)} className="w-full bg-orange-500 text-white font-semibold py-3 rounded-lg hover:bg-orange-600 transition-colors shadow-md shadow-orange-200">شروع آزمون شغلی</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* بخش ویژگی‌های منحصربفرد (اصلاح شده با ویدیو) */}
      <section id="unique-features" ref={uniqueSectionRef} className={`py-24 bg-gray-50 transition-all duration-1000 ease-in-out ${uniqueSectionIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 text-right">
              <h2 className="text-4xl font-bold text-blue-600 mb-4">ویژگی های منحصربفرد کارساز </h2>
              <p className="text-gray-500 text-lg mb-10">ما فقط یک پلتفرم کاریابی نیستیم؛ ما همراه هوشمند شما برای ساختن آینده‌ای درخشان هستیم.</p>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-start gap-5"><div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-md flex items-center justify-center"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17v-2a4 4 0 00-4-4h-1" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 11V7a4 4 0 00-4-4H5" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 11V7a4 4 0 00-4-4h-1" /></svg></div><div><h4 className="text-xl font-bold text-gray-800">تست های شخصیت شناسی</h4><p className="text-gray-500 mt-1">با آزمون‌های معتبر جهانی، جنبه‌های پنهان شخصیت خود را کشف کنید.</p></div></div>
                <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-start gap-5"><div className="flex-shrink-0 w-12 h-12 bg-green-100 text-green-600 rounded-md flex items-center justify-center"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg></div><div><h4 className="text-xl font-bold text-gray-800">مسیرهای شغلی پیشنهادی</h4><p className="text-gray-500 mt-1">بر اساس تیپ شخصیتی و استعدادهایتان، بهترین مسیرهای شغلی را به شما پیشنهاد می‌دهیم.</p></div></div>
                <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-start gap-5"><div className="flex-shrink-0 w-12 h-12 bg-orange-100 text-orange-600 rounded-md flex items-center justify-center"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8s-9-3.582-9-8 4.03-8 9-8 9 3.582 9 8z" /></svg></div><div><h4 className="text-xl font-bold text-gray-800">شبیه سازی مصاحبه</h4><p className="text-gray-500 mt-1">با هوش مصنوعی مکالمه کنید و برای مصاحبه‌های واقعی آماده شوید.</p></div></div>
              </div>
            </div>
            
            {/* بخش ویدیو پلیر */}
            <div className="lg:w-1/2">
              <div className="relative w-full rounded-xl shadow-2xl overflow-hidden border-4 border-white bg-black">
                {/* لایه گرادینت روی ویدیو برای خوانایی بهتر (اختیاری) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none z-10"></div>
                
                <video 
                  className="w-full h-full object-cover"
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  poster="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070" // تصویر کاور قبل از لود شدن
                >
                  {/* لینک نمونه ویدیو (می‌توانید با لینک ویدیوی خودتان جایگزین کنید) */}
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-business-people-in-a-meeting-discussing-strategy-4428-large.mp4" type="video/mp4" />
                  مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
                </video>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section id="testimonials" ref={testimonialsRef} className={`py-24 bg-orange-100 transition-all duration-1000 ease-in-out ${testimonialsAreVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16"><h2 className="text-4xl font-bold text-blue-500 font-bold mb-3">موفقیت کاربران</h2><p className="text-gray-600 max-w-2xl mx-auto">داستان افرادی که با کمک ما، مسیر شغلی خود را متحول کردند.</p></div>
          <Swiper modules={[Navigation]} navigation={true} spaceBetween={30} breakpoints={{ 640: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }} className="mySwiper">
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index} className="pb-4"><TestimonialCard user={testimonial} quote={testimonial.quote} /></SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      
      <section
        id="faq"
        ref={faqSectionRef}
        className={`py-24 bg-gray-50 transition-all duration-1000 ${faqSectionIsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 text-right">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">با خیال راحت شروع به یادگیری کن</h2>
              <p className="text-gray-500 text-lg mb-10">ما به شما کمک میکنیم تا بهترین خودت باشی</p>
              <div className="space-y-2">
                <AccordionItem title="پشتیبانی همه جانبه">تیم پشتیبانی ما در تمام مراحل، از انتخاب مسیر تا استخدام، در کنار شماست تا هیچوقت احساس تنهایی نکنید و با اطمینان قدم بردارید.</AccordionItem>
                <AccordionItem title="دسترسی به اساتید مجرب">از تجربه و دانش بهترین اساتید و متخصصان صنعت استفاده کنید و سوالات خود را مستقیما از آن‌ها بپرسید.</AccordionItem>
                <AccordionItem title="ضمانت بازگشت وجه">ما به کیفیت خدمات خود اطمینان داریم. در صورت عدم رضایت، تمام وجه پرداختی شما بدون هیچ سوالی بازگردانده خواهد شد.</AccordionItem>
              </div>
            </div>
            <div className="lg:w-1/2"><img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070" alt="Learn with confidence" className="rounded-xl shadow-xl w-full" /></div>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
};

export default Home;
