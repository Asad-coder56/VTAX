import React, { useEffect, useState, useRef } from "react";
import { HiChevronDown } from "react-icons/hi";
import videoSource from '../../assets/microchip artificial intelligence network Ai line circuit technology IOT Data abstract background 21922492 Stock Video at Vecteezy.mp4';
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => {
            setTextVisible(true);
          }, 500);

          if (videoRef.current) {
            videoRef.current.playbackRate = 0.8;
          }
        } else {
          setIsVisible(false);
          setTextVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, []);

  const scrollToContact = (e) => {
    if (e) e.preventDefault();
    const contactSection = document.getElementById('get-in-touch-section');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleConsultationClick = () => {
    scrollToContact();
  };

  return (
    <section 
      ref={heroRef}
      id="home-section" 
      className="relative w-full overflow-hidden min-h-screen font-jakarta"
    >
      {/* IoT Technology Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source 
            src={videoSource} 
            type="video/mp4"
          />
        </video>
        
        {/* Enhanced Dark Blue/Black Overlay for Better Theme Matching */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-blue-900/85 to-purple-900/80"></div>
        
        {/* Additional Blue Tint Overlay */}
        <div className="absolute inset-0 bg-blue-900/30 mix-blend-overlay"></div>
        
        {/* Darker Center Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/40 to-gray-900/70"></div>
        
        {/* IoT-themed particle overlay */}
        <div className="absolute inset-0">
          {/* Animated data points with matching theme */}
          <div className="absolute top-20 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 right-1/3 w-3 h-3 bg-cyan-300 rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
          <div className="absolute top-1/2 left-1/3 w-2 h-2 bg-blue-300 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-purple-300 rounded-full animate-pulse" style={{animationDelay: '2.5s'}}></div>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-20 flex flex-col items-center justify-center min-h-[90vh] md:min-h-screen text-center">
        
        {/* IoT Connection Lines Animation */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Circuit-like connections */}
          <div className={`absolute top-1/4 left-1/4 w-32 h-0.5 bg-cyan-500/40 transition-all duration-1000 transform ${isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
          <div className={`absolute top-1/3 right-1/4 w-32 h-0.5 bg-blue-500/40 transition-all duration-1000 delay-200 transform ${isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
          <div className={`absolute bottom-1/3 left-1/3 w-24 h-0.5 bg-purple-500/40 transition-all duration-1000 delay-400 transform ${isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
          
          {/* Connection nodes */}
          <div className={`absolute top-1/4 left-1/4 w-3 h-3 bg-cyan-400 rounded-full transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}></div>
          <div className={`absolute top-1/3 right-1/4 w-3 h-3 bg-blue-400 rounded-full transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}></div>
          <div className={`absolute bottom-1/3 left-1/3 w-3 h-3 bg-purple-400 rounded-full transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 w-full px-4 py-10 md:py-0">
          {/* Main Heading */}
          <div className={`transition-all duration-700 ease-out transform ${
            textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight tracking-tight">
              Building A Better
            </h1>
          </div>

          {/* "Future Together" - IoT Technology Theme */}
          <div className={`transition-all duration-700 ease-out delay-300 transform ${
            textVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}>
            <span className="relative inline-block">
              <span className="block mt-4 px-8 py-4 rounded-full font-bold text-2xl md:text-4xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white shadow-2xl tracking-wide">
                Future Together
              </span>
              {/* IoT Glow effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-600/20 rounded-full blur-xl opacity-80 -z-10"></span>
            </span>
          </div>

          {/* Tagline - IoT Solutions Focus */}
          <div className={`transition-all duration-700 ease-out delay-500 mt-6 md:mt-8 transform ${
            textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <p className="text-white text-lg md:text-2xl mb-6 md:mb-10 max-w-3xl mx-auto font-medium leading-relaxed">
              Connecting devices, data, and people with innovative IoT solutions for modern living.
              <br />
              <span className="text-base md:text-lg mt-4 block font-semibold text-cyan-200">
                Smart Homes • Connected Vehicles • IoT Sensors • Digital Transformation
              </span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 md:gap-6 justify-center transition-all duration-700 ease-out delay-700 transform ${
            textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <button 
              onClick={() => navigate("/iot-solutions")}
              className="group relative bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:bg-white/20 border border-white/20 whitespace-nowrap text-base md:text-lg font-semibold"
            >
              <span className="relative z-10">Explore IoT Solutions</span>
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>
            
            <button 
              onClick={handleConsultationClick}
              className="group relative bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:opacity-90 whitespace-nowrap text-base md:text-lg font-semibold flex items-center justify-center gap-2"
            >
              <span className="relative z-10">Get Free Consultation</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 md:h-6 md:w-6 relative z-10 transform group-hover:translate-x-2 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v8a2 2 0 01-2 2h-2M7 8H5a2 2 0 00-2 2v8a2 2 0 002 2h2m10-12V4m0 0L12 8m5-4l-5 4" />
              </svg>
              <span className="absolute inset-0 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>
          </div>

          {/* Scroll Down Icon */}
          <button 
            onClick={scrollToContact}
            className={`mt-12 md:mt-16 text-white text-4xl transition-all duration-1000 ease-out delay-1000 transform cursor-pointer ${
              textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            aria-label="Scroll to contact section"
          >
            <div className="animate-bounce bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors duration-300 border border-white/20 backdrop-blur-sm">
              <HiChevronDown />
            </div>
          </button>
        </div>
      </div>
      
      {/* Performance Optimizations */}
      <style jsx>{`
        video {
          -webkit-backface-visibility: hidden;
          -moz-backface-visibility: hidden;
          -webkit-transform: translate3d(0, 0, 0);
          -moz-transform: translate3d(0, 0, 0);
        }
        
        /* Enhanced video filter to match theme */
        video {
          filter: brightness(0.7) saturate(1.2) contrast(1.1);
        }
        
        @media (max-width: 768px) {
          video {
            display: block;
            filter: brightness(0.6) saturate(1.1);
          }
          .absolute.inset-0.w-full.h-full::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, 
              rgba(15, 23, 42, 0.9),  /* slate-900 */
              rgba(30, 41, 59, 0.85), /* slate-800 */
              rgba(30, 58, 138, 0.8) /* blue-900 */
            );
          }
        }
        
        /* Additional dark overlay for mobile */
        @media (max-width: 640px) {
          .absolute.inset-0.bg-gradient-to-br {
            background: linear-gradient(135deg, 
              rgba(15, 23, 42, 0.95),
              rgba(30, 41, 59, 0.9),
              rgba(30, 58, 138, 0.85)
            ) !important;
          }
        }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          video {
            display: block;
          }
          .transition-all,
          .animate-pulse,
          .animate-bounce {
            transition: none;
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;