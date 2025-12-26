import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Component/Navbar/Navbar';
import HomePage from './Component/HomePage/index.jsx';
import AboutPage from './Component/AboutPage/AboutPage.jsx';
import ContactPage from './Component/ContactPage/ContactPage.jsx';
import ServicesPage from './Component/Services/ServicePage/index.jsx';
import Footer from './Component/Footer/Footer.jsx';
import IOTPage from './Component/Services/IOTPage/IOTPage.jsx';
import PhotographyPage from './Component/Services/PhotographyPage/PhotographyPage.jsx';
import DigitalWellbeingPage from './Component/Services/DigitalWellbeingPage/DigitalWellbeingPage.jsx';
import TechProductPage from './Component/Services/TechProductPage/TechProductPage.jsx';

import ScrollToTop from './Component/ScrollToTop.jsx'; // <-- ADD THIS

const App = () => {
  return (
    <Router>
      <ScrollToTop />        {/* <-- ADD THIS ABOVE NAVBAR */}
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/iot-solutions" element={<IOTPage />} />
          <Route path="/photography-media" element={<PhotographyPage />} />
          <Route path="/digital-wellbeing" element={<DigitalWellbeingPage />} />
          <Route path="/tech-products" element={<TechProductPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/services" element={<ServicesPage />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  )
}

export default App;
