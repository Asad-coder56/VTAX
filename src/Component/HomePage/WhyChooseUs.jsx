import React, { useEffect, useState, useRef } from "react";

const WhyChooseVtax = () => {
  const [sectionVisible, setSectionVisible] = useState(false);
  const [leftVisible, setLeftVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState([false, false, false, false]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setTimeout(() => setSectionVisible(true), 100);
          setTimeout(() => setLeftVisible(true), 300);
          
          // Staggered animation for cards
          const delays = [400, 500, 600, 700];
          delays.forEach((delay, index) => {
            setTimeout(() => {
              setCardsVisible(prev => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, delay);
          });
        } else {
          setSectionVisible(false);
          setLeftVisible(false);
          setCardsVisible([false, false, false, false]);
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

  return (
    <section 
      ref={sectionRef}
      id="why-choose-vtax-section"
      className="relative w-full px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 py-10 md:py-16 bg-gradient-to-br from-gray-900/95 via-blue-900/90 to-purple-900/85 text-white overflow-hidden font-jakarta"
    >
      {/* Dark Blue Overlay for consistency */}
      <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
      
      {/* Enhanced IoT Circuit Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-4 w-3 h-3 bg-cyan-400 rounded-full transition-all duration-1000 ${sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-0'}`} style={{animationDelay: '0.5s'}}></div>
        <div className={`absolute bottom-1/4 right-4 w-3 h-3 bg-blue-400 rounded-full transition-all duration-1000 delay-300 ${sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-0'}`} style={{animationDelay: '1s'}}></div>
        <div className={`absolute top-1/2 left-1/4 w-3 h-3 bg-purple-400 rounded-full transition-all duration-1000 delay-500 ${sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-0'}`} style={{animationDelay: '1.5s'}}></div>
        <div className={`absolute top-1/3 right-1/3 w-2 h-2 bg-cyan-300 rounded-full transition-all duration-1000 delay-700 ${sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-0'}`} style={{animationDelay: '2s'}}></div>
        
        {/* Enhanced Circuit Connections */}
        <div className={`absolute top-1/4 left-10 w-32 h-0.5 bg-cyan-500/30 transition-all duration-1000 transform ${sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
        <div className={`absolute bottom-1/4 right-10 w-40 h-0.5 bg-blue-500/30 transition-all duration-1000 delay-200 transform ${sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
        <div className={`absolute top-1/2 right-1/3 w-24 h-0.5 bg-purple-500/30 transition-all duration-1000 delay-400 transform ${sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
      </div>

      {/* Enhanced Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/60 via-blue-900/50 to-purple-900/40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/30 to-gray-900/50"></div>

      <div className="relative grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10 items-stretch max-w-7xl mx-auto">
        {/* LEFT CARD - Enhanced IoT Technology Themed */}
        <div className={`bg-white/15 backdrop-blur-lg border border-white/20 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 shadow-lg flex flex-col justify-center relative overflow-hidden group transition-all duration-700 ease-out transform ${
          leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
        }`}>
          {/* Enhanced IoT Circuit Border Effect */}
          <div className="absolute inset-0 rounded-2xl md:rounded-3xl border-2 border-transparent group-hover:border-cyan-400/40 transition-all duration-500">
            <div className="absolute -top-2 -left-2 w-8 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -top-2 -right-2 w-8 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
            <div className="absolute -bottom-2 -left-2 w-8 h-0.5 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200"></div>
            <div className="absolute -bottom-2 -right-2 w-8 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300"></div>
          </div>

          {/* IoT Connection Node */}
          <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Why Creative <br />
              Brands Choose <br />
              Vtax
            </span>
          </h2>

          {/* CENTERED FLOATING LABELS with Enhanced IoT Theme */}
          <div className="relative w-full flex flex-col items-center justify-center mt-6 md:mt-8 lg:mt-10 gap-3 md:gap-4">
            {[
              "Why Big Brand Choose Us?",
              "Or Just Gimmick?",
              "Is They Great Agency?"
            ].map((text, index) => (
              <span 
                key={index}
                className={`px-4 md:px-6 py-2 border border-white/30 rounded-full text-xs md:text-sm transition-all duration-500 hover:bg-gradient-to-r hover:from-cyan-500/30 hover:to-blue-500/30 hover:border-cyan-400/50 hover:scale-105 transform backdrop-blur-lg group/label ${
                  leftVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                style={{ transitionDelay: `${500 + (index * 100)}ms` }}
              >
                {text}
                {/* IoT Connection Dot */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover/label:opacity-100 transition-opacity duration-300"></div>
              </span>
            ))}
          </div>

          <div className={`mt-8 md:mt-10 lg:mt-12 transition-all duration-700 ease-out delay-800 transform ${
            leftVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}>
            <p className="text-gray-300 leading-relaxed max-w-xl text-center mx-auto text-sm md:text-base">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has.
            </p>
          </div>

          {/* IoT Data Flow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-blue-500/0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl md:rounded-3xl"></div>
        </div>

        {/* RIGHT GRID – Enhanced IoT Theme */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {[
            { number: "01", title: "Expert Team", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has.", color: "from-cyan-400 to-blue-400" },
            { number: "02", title: "Fast Delivery", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has.", color: "from-blue-400 to-purple-400" },
            { number: "03", title: "Data-Driven", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has.", color: "from-purple-400 to-cyan-400" },
            { number: "04", title: "24/7 Support", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has.", color: "from-cyan-400 to-blue-400" }
          ].map((card, index) => (
            <div 
              key={index}
              className={`bg-white/15 backdrop-blur-lg border border-white/20 p-6 md:p-8 rounded-2xl md:rounded-3xl relative overflow-hidden hover:bg-white/20 hover:border-cyan-400/40 transition-all duration-300 group transform transition-all duration-700 ease-out ${
                cardsVisible[index] 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-10 scale-95'
              }`}
              style={{ transitionDelay: `${400 + (index * 100)}ms` }}
            >
              {/* Enhanced IoT Circuit Border */}
              <div className="absolute inset-0 rounded-2xl md:rounded-3xl border-2 border-transparent group-hover:border-cyan-400/30 transition-all duration-500">
                <div className="absolute -top-1 -left-1 w-6 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -top-1 -right-1 w-6 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
                <div className="absolute -bottom-1 -left-1 w-6 h-0.5 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200"></div>
                <div className="absolute -bottom-1 -right-1 w-6 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300"></div>
              </div>

              {/* Enhanced IoT Connection Node */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              
              {/* Large number with enhanced gradient effect */}
              <span className="block text-[80px] md:text-[100px] lg:text-[120px] text-white/10 font-bold leading-none mb-[-10px] md:mb-[-15px] lg:mb-[-20px] group-hover:text-white/15 transition-all duration-500">
                {card.number}
              </span>
              
              {/* Title with enhanced IoT-themed underline */}
              <h3 className="text-lg md:text-xl font-semibold mb-2 relative inline-block text-gray-100">
                {card.title}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r ${card.color} group-hover:w-full transition-all duration-500`}></span>
              </h3>
              
              {/* Description */}
              <p className="text-gray-300 text-xs md:text-sm leading-relaxed mt-2">
                {card.description}
              </p>
              
              {/* Enhanced IoT Arrow on hover */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0 group/arrow">
                <svg 
                  className="w-5 h-5 text-cyan-400 group-hover/arrow:text-blue-400 transition-colors duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>

              {/* Enhanced Circuit line effect on hover */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-700"></div>

              {/* Data Flow Animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-blue-500/0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl md:rounded-3xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseVtax;