import React, { useEffect, useState, useRef } from "react";

export default function AboutUs() {
  const [sectionVisible, setSectionVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState([false, false, false]);
  const aboutRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setSectionVisible(true);
          setTimeout(() => setTextVisible(true), 300);
          setTimeout(() => setImageVisible(true), 600);
          
          // Staggered animations for stats
          setTimeout(() => setStatsVisible([true, false, false]), 300);
          setTimeout(() => setStatsVisible([true, true, false]), 400);
          setTimeout(() => setStatsVisible([true, true, true]), 500);
        } else {
          setSectionVisible(false);
          setTextVisible(false);
          setImageVisible(false);
          setStatsVisible([false, false, false]);
        }
      },
      { threshold: 0.1 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => {
      if (aboutRef.current) {
        observer.unobserve(aboutRef.current);
      }
    };
  }, []);

  return (
    <div 
      ref={aboutRef}
      id="about-us-section"
      className="relative w-full bg-gradient-to-br from-gray-900/95 via-blue-900/90 to-purple-900/85 text-white font-jakarta py-12 md:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Dark Blue Overlay for consistency */}
      <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
      
      {/* Enhanced Circuit Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-5 w-3 h-3 bg-cyan-400 rounded-full transition-all duration-1000 ${
          sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '0.5s'}}></div>
        <div className={`absolute bottom-1/4 right-5 w-3 h-3 bg-blue-400 rounded-full transition-all duration-1000 delay-300 ${
          sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '1s'}}></div>
        <div className={`absolute top-1/3 right-1/4 w-2 h-2 bg-purple-400 rounded-full transition-all duration-1000 delay-500 ${
          sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '1.5s'}}></div>
        <div className={`absolute top-1/2 left-1/3 w-2 h-2 bg-cyan-300 rounded-full transition-all duration-1000 delay-700 ${
          sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '2s'}}></div>
        
        {/* Enhanced Circuit Connections */}
        <div className={`absolute top-1/4 left-10 w-32 h-0.5 bg-cyan-500/30 transition-all duration-1000 transform ${
          sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
        <div className={`absolute bottom-1/4 right-10 w-40 h-0.5 bg-blue-500/30 transition-all duration-1000 delay-200 transform ${
          sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
        <div className={`absolute top-1/2 right-1/3 w-24 h-0.5 bg-purple-500/30 transition-all duration-1000 delay-400 transform ${
          sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
      </div>

      {/* Enhanced Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/60 via-blue-900/50 to-purple-900/40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/30 to-gray-900/50"></div>

      <div className={`relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center transition-all duration-700 ${
        sectionVisible ? 'opacity-100' : 'opacity-0'
      }`}>
        
        {/* Left Text Section */}
        <div className={`space-y-4 md:space-y-6 transition-all duration-700 ease-out transform ${
          textVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
        }`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              About Us
            </span>
          </h2>

          <div className="space-y-4">
            <div className={`transition-all duration-700 ease-out delay-100 transform ${
              textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}>
              <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-200">
                Since 2013, our diverse team—from psychology to IoT to gaming—has been
                building impactful solutions. Starting with events and festivals, we grew
                into software and IoT services, now working with clients locally and
                internationally. We are currently seeking investors to scale our vision.
              </p>
            </div>

            <div className={`transition-all duration-700 ease-out delay-300 transform ${
              textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}>
              <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-300">
                Since 2013, our diverse team—from psychology to IoT to gaming—has been
                building impactful solutions. Starting with events and festivals, we grew
                into software and IoT services.
              </p>
            </div>
          </div>

          {/* Stats - Responsive grid with IoT theme */}
          <div className={`grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8 transition-all duration-700 ease-out delay-500 transform ${
            textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            {[
              { number: "10+", label: "Years Experience" },
              { number: "200+", label: "Projects Done" },
              { number: "50+", label: "Happy Clients" }
            ].map((stat, index) => (
              <div 
                key={index}
                className={`group relative bg-white/15 backdrop-blur-lg border border-white/20 p-4 rounded-xl text-center hover:bg-white/20 hover:border-cyan-400/40 transition-all duration-300 ${
                  statsVisible[index] 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-10 scale-95'
                }`}
              >
                {/* IoT Circuit Border */}
                <div className="absolute -top-2 -left-2 w-4 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -top-2 -right-2 w-4 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
                
                {/* Connection node */}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 group-hover:scale-105 transition-transform duration-300 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  {stat.number}
                </p>
                <p className="text-xs sm:text-sm md:text-base text-gray-300">
                  {stat.label}
                </p>
                
                {/* Hover line effect */}
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full group-hover:left-0 transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image Section */}
        <div className={`w-full h-full flex justify-center lg:justify-end transition-all duration-700 ease-out delay-200 transform ${
          imageVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-10 scale-95'
        }`}>
          <div className="relative w-full max-w-lg lg:max-w-none overflow-hidden group">
            {/* Enhanced Circuit border effect */}
            <div className={`absolute inset-0 border-2 border-transparent rounded-2xl md:rounded-3xl transition-all duration-700 delay-400 ${
              imageVisible ? 'opacity-100' : 'opacity-0'
            }`}>
              <div className="absolute -top-2 -left-2 w-8 h-0.5 bg-cyan-400 rounded-full opacity-60"></div>
              <div className="absolute -top-2 -right-2 w-8 h-0.5 bg-blue-400 rounded-full opacity-60"></div>
              <div className="absolute -bottom-2 -left-2 w-8 h-0.5 bg-purple-400 rounded-full opacity-60"></div>
              <div className="absolute -bottom-2 -right-2 w-8 h-0.5 bg-cyan-400 rounded-full opacity-60"></div>
            </div>

            {/* Main Image */}
            <div className="relative overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl border border-white/20">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Team"
                className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-105"
              />
              
              {/* Enhanced IoT gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Enhanced Data flow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-blue-500/0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 rounded-2xl md:rounded-3xl"></div>
              
              {/* IoT Circuit Connection Points */}
              <div className="absolute top-4 left-4 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></div>
              <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300"></div>
            </div>
            
            {/* Enhanced IoT technology badge */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-xl shadow-lg transform rotate-3 group-hover:rotate-0 transition-all duration-300 backdrop-blur-lg border border-white/20 group/badge">
              <span className="text-sm md:text-base font-semibold">Since 2013</span>
              {/* Small connection dot */}
              <div className="absolute -bottom-1 left-1/2 w-3 h-3 bg-cyan-400 rounded-full transform -translate-x-1/2 opacity-0 group-hover/badge:opacity-100 transition-opacity duration-300"></div>
              {/* IoT Circuit Border */}
              <div className="absolute -top-1 -left-1 w-4 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover/badge:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -top-1 -right-1 w-4 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover/badge:opacity-100 transition-opacity duration-300 delay-100"></div>
            </div>
            
            {/* Connection line from badge */}
            <div className="absolute -top-2 -right-2 w-8 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 transform rotate-45 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
}