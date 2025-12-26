import React, { useEffect, useState, useRef } from "react";
import { FiTarget, FiCamera, FiSmartphone, FiTrendingUp, FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function ServicesSolutions() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  const services = [
    {
      id: "iot",
      icon: <FiTarget className="w-8 h-8" />,
      title: "IoT Solutions",
      desc: "Smart, connected devices for modern living, vehicle management, sensors, smart locks and more.",
      path: "/iot-solutions",
      color: "from-cyan-400 to-blue-400"
    },
    {
      id: "photography",
      icon: <FiCamera className="w-8 h-8" />,
      title: "Photography & Media",
      desc: "Professional photography and media solutions, TVC and PR Team for brands and events.",
      path: "/photography-media",
      color: "from-blue-400 to-purple-400"
    },
    {
      id: "wellbeing",
      icon: <FiSmartphone className="w-8 h-8" />,
      title: "Digital Well-being",
      desc: "Empowering the next generation with safer and healthier digital experiences.",
      path: "/digital-wellbeing",
      color: "from-purple-400 to-cyan-400"
    },
    {
      id: "tech",
      icon: <FiTrendingUp className="w-8 h-8" />,
      title: "Tech Product",
      desc: "Innovative tech products designed for the modern AI-driven world.",
      path: "/tech-products",
      color: "from-cyan-400 to-purple-400"
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleCardClick = (path) => {
    navigate(path);
  };

  return (
    <div 
      ref={sectionRef}
      id="services-solutions-section"
      className="relative w-full bg-gradient-to-br from-gray-900/95 via-blue-900/90 to-purple-900/85 text-white font-jakarta py-12 md:py-16 px-4 lg:px-6 overflow-hidden"
    >
      {/* Dark Blue Overlay for consistency */}
      <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
      
      {/* IoT Circuit Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-10 left-5 w-3 h-3 bg-cyan-400 rounded-full transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '0.5s'}}></div>
        <div className={`absolute bottom-10 right-5 w-3 h-3 bg-blue-400 rounded-full transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '1s'}}></div>
        <div className={`absolute top-1/3 right-10 w-2 h-2 bg-purple-400 rounded-full transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '1.5s'}}></div>
        <div className={`absolute top-1/2 left-1/3 w-2 h-2 bg-cyan-300 rounded-full transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '2s'}}></div>
        
        {/* Circuit Connections */}
        <div className={`absolute top-10 left-10 w-32 h-0.5 bg-cyan-500/30 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
        <div className={`absolute bottom-10 right-10 w-40 h-0.5 bg-blue-500/30 transition-all duration-1000 delay-200 transform ${
          isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
        <div className={`absolute top-1/4 right-1/3 w-24 h-0.5 bg-purple-500/30 transition-all duration-1000 delay-400 transform ${
          isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
      </div>

      {/* Enhanced Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/60 via-blue-900/50 to-purple-900/40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/30 to-gray-900/50"></div>

      <div className="relative max-w-7xl mx-auto p-6 md:p-10 rounded-2xl md:rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20">
        {/* IoT Circuit Border on Main Container */}
        <div className="absolute -top-2 -left-2 w-6 h-0.5 bg-cyan-400 rounded-full opacity-60"></div>
        <div className="absolute -top-2 -right-2 w-6 h-0.5 bg-blue-400 rounded-full opacity-60"></div>
        <div className="absolute -bottom-2 -left-2 w-6 h-0.5 bg-purple-400 rounded-full opacity-60"></div>
        <div className="absolute -bottom-2 -right-2 w-6 h-0.5 bg-cyan-400 rounded-full opacity-60"></div>

        {/* Responsive header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12 gap-6 md:gap-0">
          <div className={`transition-all duration-500 ease-out transform ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Our Services & <br className="hidden sm:block" /> Solutions
              </span>
            </h2>
          </div>
          
          <div className={`transition-all duration-500 ease-out delay-150 transform ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-sm">
              Explore our diverse ventures across technology, media, and innovation.
            </p>
          </div>
        </div>

        {/* Responsive grid with staggered animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              onClick={() => handleCardClick(service.path)}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`relative bg-white/15 backdrop-blur-lg border border-white/20 p-6 sm:p-8 rounded-2xl
                transform transition-all duration-500 ease-out cursor-pointer
                hover:scale-[1.02] hover:border-cyan-400/40 hover:bg-white/20 group
                flex flex-col h-full
                ${isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
                }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
              }}
            >
              {/* IoT Circuit Border Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-cyan-400/30 transition-all duration-500">
                <div className="absolute -top-1 -left-1 w-6 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -top-1 -right-1 w-6 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
                <div className="absolute -bottom-1 -left-1 w-6 h-0.5 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200"></div>
                <div className="absolute -bottom-1 -right-1 w-6 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300"></div>
              </div>

              {/* Icon container */}
              <div className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br ${service.color} 
                flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="text-white">
                  {service.icon}
                </div>
                
                {/* IoT Connection Node */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Inner Circuit Ring */}
                <div className="absolute inset-3 rounded-full border border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-3 relative inline-block text-gray-100">
                {service.title}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r ${service.color} group-hover:w-full transition-all duration-500`}></span>
              </h3>
              
              {/* Description - Fixed height for consistency */}
              <p className="text-sm sm:text-base leading-relaxed text-gray-300 mb-4 sm:mb-6 flex-grow min-h-[72px]">
                {service.desc}
              </p>
              
              {/* Learn More link - Always at the same position */}
              <div className="inline-flex items-center font-medium text-cyan-300 hover:text-cyan-200 transition-all group/link text-sm sm:text-base mt-auto pt-4 border-t border-gray-700/50">
                <span className="relative">
                  Learn More
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-cyan-400 group-hover/link:w-full transition-all duration-300"></span>
                </span>
                <FiArrowRight 
                  className="w-4 h-4 ml-2 transform group-hover/link:translate-x-2 
                    transition-transform duration-300" 
                />
                
                {/* IoT Connection Dot */}
                <div className="absolute -right-2 top-1/2 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover/link:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* IoT Connection Line on Hover */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-700"></div>
              
              {/* Data Flow Animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-blue-500/0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl"></div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className={`mt-10 sm:mt-12 text-center transition-all duration-500 delay-700 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <button
            onClick={() => navigate("/services")}
            className="group relative bg-white/15 backdrop-blur-lg border border-white/20 hover:border-cyan-400/40
              px-6 py-3 rounded-full font-medium text-white transition-all duration-300
              hover:bg-white/20 hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">View All Services</span>
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            
            {/* IoT Connection Dot */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* IoT Circuit Border */}
            <div className="absolute -top-2 -left-2 w-6 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -top-2 -right-2 w-6 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
          </button>
        </div>
      </div>
    </div>
  );
}