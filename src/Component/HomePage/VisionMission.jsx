import React, { useEffect, useState, useRef } from "react";

export default function VisionMission() {
  const [isVisible, setIsVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState([false, false]);
  const [logosVisible, setLogosVisible] = useState([false, false, false, false, false]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          
          setTimeout(() => setStatsVisible([true, false]), 200);
          setTimeout(() => setStatsVisible([true, true]), 400);
          
          logosVisible.forEach((_, index) => {
            setTimeout(() => {
              setLogosVisible(prev => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, 600 + (index * 100));
          });
        } else {
          setIsVisible(false);
          setStatsVisible([false, false]);
          setLogosVisible([false, false, false, false, false]);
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
  }, [logosVisible.length]);

  return (
    <div 
      ref={sectionRef}
      id="vision-mission-section"
      className="relative w-full bg-gradient-to-br from-gray-900/95 via-blue-900/90 to-purple-900/85 text-white font-jakarta pt-4 sm:pt-6 lg:pt-8 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Dark Blue Overlay for consistency */}
      <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
      
      {/* IoT Circuit Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-10 left-4 w-3 h-3 bg-cyan-400 rounded-full transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '0.5s'}}></div>
        <div className={`absolute bottom-10 right-4 w-3 h-3 bg-blue-400 rounded-full transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '1s'}}></div>
        <div className={`absolute top-1/3 right-1/4 w-2 h-2 bg-purple-400 rounded-full transition-all duration-1000 delay-500 ${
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
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-x-0'
        }`}></div>
        <div className={`absolute top-1/4 right-1/3 w-24 h-0.5 bg-purple-500/30 transition-all duration-1000 delay-400 transform ${
          isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
      </div>

      {/* Enhanced Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/60 via-blue-900/50 to-purple-900/40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/30 to-gray-900/50"></div>

      {/* Trusted logos section */}
      <div className={`relative max-w-6xl mx-auto mt-6 sm:mt-8 lg:mt-10 border border-white/30 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg bg-white/10 backdrop-blur-lg transition-all duration-500 ease-out transform ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-8'
      }`}>
        {/* IoT Circuit Border */}
        <div className="absolute -top-2 -left-2 w-6 h-0.5 bg-cyan-400 rounded-full opacity-60"></div>
        <div className="absolute -top-2 -right-2 w-6 h-0.5 bg-blue-400 rounded-full opacity-60"></div>
        
        <h2 className="text-center text-lg sm:text-xl lg:text-2xl font-medium sm:font-semibold mb-4 sm:mb-6 text-gray-100">
          Trusted by Industry Leaders
        </h2>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8">
          {[1, 2, 3, 4, 5].map((item, index) => (
            <div
              key={index}
              className={`flex items-center justify-center min-w-[100px] sm:min-w-[120px] transition-all duration-500 ease-out transform hover:scale-105 group ${
                logosVisible[index] 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-4'
              }`}
              style={{
                transitionDelay: isVisible ? `${600 + (index * 100)}ms` : '0ms'
              }}
            >
              <div className="relative w-20 h-12 sm:w-24 sm:h-14 bg-white/15 backdrop-blur-md border border-white/20 rounded-lg flex items-center justify-center hover:bg-white/20 hover:border-cyan-400/40 transition-all duration-300 group">
                <span className="text-sm sm:text-base text-gray-100 group-hover:text-cyan-300 transition-colors duration-300">Logo {item}</span>
                {/* IoT Connection Dot */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {/* IoT Circuit Connection */}
                <div className="absolute -bottom-2 left-1/2 w-8 h-0.5 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vision & Mission Section */}
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 py-10 sm:py-16 lg:py-20 px-4 sm:px-6">
        {/* Left side - Vision and Stats */}
        <div className={`transition-all duration-500 ease-out transform ${
          isVisible 
            ? 'opacity-100 translate-x-0' 
            : 'opacity-0 -translate-x-8'
        }`}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Our Vision & <br className="hidden sm:block" /> Mission
            </span>
          </h2>

          {/* Stats section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mt-8 sm:mt-10 lg:mt-12">
            <div className={`relative bg-white/15 backdrop-blur-lg border border-white/20 p-4 sm:p-6 rounded-2xl transition-all duration-500 ease-out transform hover:scale-[1.02] hover:bg-white/20 hover:border-cyan-400/40 group ${
              statsVisible[0] 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-95'
            }`}
            style={{ transitionDelay: isVisible ? '200ms' : '0ms' }}>
              {/* IoT Circuit Border */}
              <div className="absolute -top-1 -left-1 w-6 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -top-1 -right-1 w-6 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
              
              {/* IoT Connection Dot */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <p className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">500+</p>
              <p className="text-sm sm:text-base lg:text-lg mt-2 text-gray-200">
                World brands have collaborated with us
              </p>
              
              {/* Hover line effect */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-500"></div>
            </div>

            <div className={`relative bg-white/15 backdrop-blur-lg border border-white/20 p-4 sm:p-6 rounded-2xl transition-all duration-500 ease-out transform hover:scale-[1.02] hover:bg-white/20 hover:border-blue-400/40 group ${
              statsVisible[1] 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-95'
            }`}
            style={{ transitionDelay: isVisible ? '400ms' : '0ms' }}>
              {/* IoT Circuit Border */}
              <div className="absolute -top-1 -left-1 w-6 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -top-1 -right-1 w-6 h-0.5 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
              
              {/* IoT Connection Dot */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <p className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">1000+</p>
              <p className="text-sm sm:text-base lg:text-lg mt-2 text-gray-200">
                Projects Completed
              </p>
              
              {/* Hover line effect */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-500"></div>
            </div>
          </div>

          {/* IoT-themed additional stat */}
          {isVisible && (
            <div className="hidden lg:block mt-8 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 p-6 rounded-2xl backdrop-blur-lg border border-white/20 transition-all duration-1000 delay-700 opacity-0 animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
              <p className="text-xl text-gray-100 mt-3">
                Transforming ideas into impactful digital experiences since 2013
              </p>
            </div>
          )}
        </div>

        {/* Right side - Vision & Mission Text */}
        <div className={`transition-all duration-500 ease-out transform ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        } text-base sm:text-lg lg:text-xl leading-relaxed mt-6 lg:mt-0`}
        style={{ transitionDelay: isVisible ? '300ms' : '0ms' }}>
          
          {/* Vision Section */}
          <div className="mb-6 sm:mb-8 lg:mb-10 group">
            <div className="flex items-center mb-3 sm:mb-4">
              <div className="w-8 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mr-3 group-hover:w-12 transition-all duration-500"></div>
              <p className="text-xl sm:text-2xl lg:text-3xl font-semibold italic text-gray-100">
                Vision
              </p>
              {/* IoT Connection Dot */}
              <div className="w-2 h-2 bg-cyan-400 rounded-full ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <p className="pl-11 text-gray-200">
              Working Towards A Better Future Through Technology And Creativity.
            </p>
            {/* IoT Connection Line */}
            <div className="absolute left-8 top-1/2 w-0.5 h-16 bg-gradient-to-b from-cyan-400/30 to-blue-400/30 mt-2 -translate-y-1/2"></div>
          </div>

          {/* Mission Section */}
          <div className="group">
            <div className="flex items-center mb-3 sm:mb-4">
              <div className="w-8 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mr-3 group-hover:w-12 transition-all duration-500"></div>
              <p className="text-xl sm:text-2xl lg:text-3xl font-semibold italic text-gray-100">
                Mission
              </p>
              {/* IoT Connection Dot */}
              <div className="w-2 h-2 bg-blue-400 rounded-full ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <p className="pl-11 text-gray-200">
              With Diligence, Focus, And Imagination, We Create Safer, More Interesting
              And Inclusive Digital Experiences.
            </p>
            {/* IoT Connection Line */}
            <div className="absolute left-8 top-1/2 w-0.5 h-16 bg-gradient-to-b from-blue-400/30 to-purple-400/30 mt-2 -translate-y-1/2"></div>
          </div>

          {/* Call to Action - Mobile only */}
          <div className="lg:hidden mt-8">
            <button className="relative w-full py-3 px-6 bg-white/15 backdrop-blur-lg border border-white/20 hover:bg-white/20 hover:border-cyan-400/40 rounded-full font-medium text-white transition-all duration-300 group">
              <span className="relative z-10">Learn More About Our Journey</span>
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

      {/* IoT Circuit Divider */}
      <div className={`relative max-w-4xl mx-auto h-px transition-all duration-1000 ${
        isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
      }`}>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"></div>
        <div className="absolute left-1/4 top-1/2 w-4 h-4 bg-cyan-400 rounded-full -translate-y-1/2 flex items-center justify-center">
          <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
        </div>
        <div className="absolute right-1/4 top-1/2 w-4 h-4 bg-blue-400 rounded-full -translate-y-1/2 flex items-center justify-center">
          <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
        </div>
        <div className="absolute left-1/2 top-1/2 w-4 h-4 bg-purple-400 rounded-full -translate-y-1/2 flex items-center justify-center">
          <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
        </div>
      </div>

      {/* IoT-themed highlight for mobile */}
      {isVisible && (
        <div className="lg:hidden mt-8 mb-6 px-4">
          <div className="bg-gradient-to-r from-cyan-500/20 to-purple-600/20 p-6 rounded-2xl backdrop-blur-lg border border-white/20 text-center transition-all duration-700 delay-1000 opacity-0 animate-fadeIn">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
            </div>
            <p className="text-lg text-gray-100">
              Committed to excellence in every project
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .transform, .transition-all, .animate-pulse, .animate-fadeIn {
            transition: none !important;
            animation: none !important;
          }
        }
        
        /* Enhanced circuit animation */
        @keyframes circuitPulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        
        .circuit-pulse {
          animation: circuitPulse 2s infinite;
        }
      `}</style>
    </div>
  );
}