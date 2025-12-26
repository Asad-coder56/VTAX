import React, { useEffect, useState, useRef } from "react";
import { FiStar, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const ClientTestimonial = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [statsVisible, setStatsVisible] = useState([false, false, false]);
  const [logosVisible, setLogosVisible] = useState([false, false, false, false, false]);
  const autoplayRef = useRef(null);
  const sectionRef = useRef(null);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      quote: "Vtax Transformed Our Entire Digital Presence. The Results Exceeded Our Expectations — 300% Increase In Leads Within 3 Months",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "CTO, InnovateLabs",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      quote: "Their IoT solutions revolutionized our operations. Efficiency improved by 150% while reducing costs by 40%.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Marketing Director, GlobalCorp",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      quote: "The digital well-being program transformed our team's productivity. Work-life balance improved dramatically.",
      rating: 4
    }
  ];

  const stats = [
    { value: "1000+", label: "Projects Completed", delay: 100 },
    { value: "200+", label: "Happy Clients", delay: 200 },
    { value: "98%", label: "Client Satisfaction", delay: 300 },
  ];

  const clientLogos = [
    "https://randomuser.me/api/portraits/women/44.jpg",
    "https://randomuser.me/api/portraits/men/32.jpg",
    "https://randomuser.me/api/portraits/men/40.jpg",
    "https://randomuser.me/api/portraits/women/65.jpg",
    "https://randomuser.me/api/portraits/men/75.jpg",
  ];

  // Handle testimonial navigation
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          
          // Staggered animations for stats
          stats.forEach((stat, index) => {
            setTimeout(() => {
              setStatsVisible(prev => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, stat.delay);
          });
          
          // Staggered animations for logos
          clientLogos.forEach((_, index) => {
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
          setStatsVisible([false, false, false]);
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
  }, [stats, clientLogos]);

  // Auto-play testimonials
  useEffect(() => {
    if (autoplay && isVisible) {
      autoplayRef.current = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [autoplay, isVisible, testimonials.length]);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-900/95 via-blue-900/90 to-purple-900/85 text-white overflow-hidden font-jakarta"
    >
      {/* Dark Blue Overlay for consistency */}
      <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
      
      {/* Enhanced IoT Circuit Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-10 left-4 w-3 h-3 bg-cyan-400 rounded-full transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'}`} style={{animationDelay: '0.5s'}}></div>
        <div className={`absolute bottom-10 right-4 w-3 h-3 bg-blue-400 rounded-full transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'}`} style={{animationDelay: '1s'}}></div>
        <div className={`absolute top-1/3 right-1/4 w-3 h-3 bg-purple-400 rounded-full transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'}`} style={{animationDelay: '1.5s'}}></div>
        <div className={`absolute top-1/2 left-1/3 w-2 h-2 bg-cyan-300 rounded-full transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'}`} style={{animationDelay: '2s'}}></div>
        
        {/* Enhanced Circuit Connections */}
        <div className={`absolute top-10 left-10 w-32 h-0.5 bg-cyan-500/30 transition-all duration-1000 transform ${isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
        <div className={`absolute bottom-10 right-10 w-40 h-0.5 bg-blue-500/30 transition-all duration-1000 delay-200 transform ${isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
        <div className={`absolute top-1/2 right-1/3 w-24 h-0.5 bg-purple-500/30 transition-all duration-1000 delay-400 transform ${isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
      </div>

      {/* Enhanced Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/60 via-blue-900/50 to-purple-900/40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/30 to-gray-900/50"></div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          {/* LEFT SIDE CONTENT */}
          <div className="flex flex-col justify-between h-full">
            <div>
              {/* Heading with animation */}
              <div className={`transition-all duration-700 ease-out transform ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 -translate-y-8'
              }`}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    What Our Clients Say
                  </span>
                </h2>

                <p className="text-gray-200 text-base sm:text-lg max-w-lg mb-8 leading-relaxed">
                  Don't just take our word for it. Here's what industry leaders say
                  about working with us
                </p>
              </div>

              {/* Enhanced STATS with staggered animation */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className={`bg-white/15 backdrop-blur-lg border border-white/20 p-4 sm:p-5 rounded-xl sm:rounded-2xl transition-all duration-500 ease-out transform hover:scale-[1.02] hover:bg-white/20 hover:border-cyan-400/40 group ${
                      statsVisible[index] 
                        ? 'opacity-100 translate-y-0 scale-100' 
                        : 'opacity-0 translate-y-8 scale-95'
                    }`}
                  >
                    {/* IoT Circuit Border */}
                    <div className="absolute -top-2 -left-2 w-4 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute -top-2 -right-2 w-4 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
                    
                    {/* IoT Connection Node */}
                    <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-1">
                      {stat.value}
                    </h3>
                    <p className="text-gray-200 text-xs sm:text-sm">
                      {stat.label}
                    </p>
                    
                    {/* Hover line effect */}
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-500"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced CLIENT LOGOS with animation */}
            <div className={`transition-all duration-700 ease-out delay-500 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}>
              <p className="text-gray-200 text-sm mb-4">Trusted by leading companies</p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {clientLogos.map((logo, index) => (
                  <div 
                    key={index}
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-lg border-2 border-white/20 flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-110 hover:border-cyan-400/40 group ${
                      logosVisible[index] 
                        ? 'opacity-100 scale-100' 
                        : 'opacity-0 scale-90'
                    }`}
                  >
                    <img
                      src={logo}
                      alt={`client ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {/* IoT connection dot */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                ))}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-lg border-2 border-white/20 flex items-center justify-center group hover:border-cyan-400/40 transition-all duration-300">
                  <span className="text-gray-200 text-sm group-hover:text-cyan-300 transition-colors duration-300">50+</span>
                  {/* IoT connection dot */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced RIGHT SIDE - TESTIMONIAL CAROUSEL */}
          <div className={`transition-all duration-700 ease-out delay-300 transform ${
            isVisible 
              ? 'opacity-100 translate-y-0 scale-100' 
              : 'opacity-0 translate-y-8 scale-95'
          }`}>
            <div className="bg-white/15 backdrop-blur-lg border border-white/20 p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl shadow-xl h-full flex flex-col justify-center relative overflow-hidden group">
              {/* Enhanced IoT Circuit Border Effect */}
              <div className="absolute inset-0 rounded-2xl sm:rounded-3xl border-2 border-transparent group-hover:border-cyan-400/40 transition-all duration-500">
                <div className="absolute -top-2 -left-2 w-8 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -top-2 -right-2 w-8 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
                <div className="absolute -bottom-2 -left-2 w-8 h-0.5 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200"></div>
                <div className="absolute -bottom-2 -right-2 w-8 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300"></div>
              </div>

              {/* Navigation buttons */}
              <div className="flex justify-between items-center mb-6 sm:mb-8">
                <div className="flex space-x-1">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setAutoplay(false);
                        setCurrentTestimonial(idx);
                      }}
                      className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                        idx === currentTestimonial 
                          ? 'bg-gradient-to-r from-cyan-400 to-blue-400 w-4 sm:w-6' 
                          : 'bg-white/40 hover:bg-cyan-400/60'
                      }`}
                      aria-label={`Go to testimonial ${idx + 1}`}
                    />
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setAutoplay(false);
                      prevTestimonial();
                    }}
                    className="p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-gradient-to-r hover:from-cyan-500/30 hover:to-blue-500/30 hover:border-cyan-400/40 transition-all duration-300 group"
                    aria-label="Previous testimonial"
                  >
                    <FiChevronLeft className="w-5 h-5 text-gray-200 group-hover:text-cyan-300 transition-colors duration-300" />
                    {/* IoT connection dot */}
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                  <button
                    onClick={() => {
                      setAutoplay(false);
                      nextTestimonial();
                    }}
                    className="p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-gradient-to-r hover:from-cyan-500/30 hover:to-blue-500/30 hover:border-cyan-400/40 transition-all duration-300 group"
                    aria-label="Next testimonial"
                  >
                    <FiChevronRight className="w-5 h-5 text-gray-200 group-hover:text-cyan-300 transition-colors duration-300" />
                    {/* IoT connection dot */}
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </div>
              </div>

              {/* Enhanced IoT Quote icon */}
              <div className="text-4xl sm:text-5xl text-cyan-400/30 mb-4 sm:mb-6">"</div>

              {/* Testimonial content */}
              <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                      index === currentTestimonial
                        ? 'opacity-100 translate-x-0'
                        : index < currentTestimonial
                        ? 'opacity-0 -translate-x-full'
                        : 'opacity-0 translate-x-full'
                    }`}
                  >
                    <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-gray-100 mb-6 sm:mb-8">
                      {testimonial.quote}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="relative">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-white/20 group-hover:border-cyan-400/50 transition-all duration-300"
                            loading="lazy"
                          />
                          {/* IoT connection dot */}
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-semibold text-gray-100">
                            {testimonial.name}
                          </h3>
                          <p className="text-gray-300 text-sm sm:text-base">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>

                      {/* Enhanced IoT-themed Stars */}
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FiStar
                            key={i}
                            className={`w-5 h-5 ${
                              i < testimonial.rating 
                                ? 'text-cyan-400 fill-cyan-400/40' 
                                : 'text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Data Flow Animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-blue-500/0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl sm:rounded-3xl"></div>

              {/* View all link for mobile */}
              <div className="mt-6 sm:mt-8 lg:hidden text-center">
                <button className="text-cyan-300 hover:text-cyan-200 text-sm font-medium transition-colors duration-300 flex items-center justify-center gap-2">
                  View All Testimonials
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Trust badges for larger screens */}
        <div className={`hidden lg:flex justify-center gap-8 mt-12 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {[
            { value: "24/7", label: "Support", color: "from-cyan-400 to-blue-400" },
            { value: "5.0", label: "Avg. Rating", color: "from-blue-400 to-purple-400" },
            { value: "50+", label: "Countries", color: "from-purple-400 to-cyan-400" }
          ].map((badge, index) => (
            <div key={index} className="text-center group relative">
              <div className={`text-2xl font-bold bg-gradient-to-r ${badge.color} bg-clip-text text-transparent`}>
                {badge.value}
              </div>
              <div className="text-gray-200 text-sm">{badge.label}</div>
              {/* IoT connection dot */}
              <div className="w-3 h-3 bg-cyan-400 rounded-full mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              {/* IoT connection line */}
              <div className="absolute -bottom-2 left-1/2 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-12 group-hover:-translate-x-6 transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientTestimonial;