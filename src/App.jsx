import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// ایمپورت صفحات
import Home from './pages/Home';
import Login from './component/Login in';
import Signup from './component/signup';
import About from './component/Aboutus';
import Contact from './component/Contact';
import Services from './component/Services';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* مسیرهای جدید */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
