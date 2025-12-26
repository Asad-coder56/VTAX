import React, { useEffect, useState, useRef } from "react";
import { FiPackage, FiSmartphone, FiGlobe, FiCpu, FiCheck, FiArrowRight, FiCode, FiDatabase } from "react-icons/fi";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import videoSource from '../../../assets/microchip artificial intelligence network Ai line circuit technology IOT Data abstract background 21922492 Stock Video at Vecteezy.mp4';

const TechProductPage = () => {
  const [isHeroVisible, setIsHeroVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [isContentVisible, setIsContentVisible] = useState(false);
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Observer for hero section
    const heroObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsHeroVisible(true);
          setTimeout(() => {
            setTextVisible(true);
          }, 500);

          if (videoRef.current) {
            videoRef.current.playbackRate = 0.8;
          }
        } else {
          setIsHeroVisible(false);
          setTextVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    // Observer for content sections
    const contentObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsContentVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      heroObserver.observe(heroRef.current);
    }

    if (contentRef.current) {
      contentObserver.observe(contentRef.current);
    }

    return () => {
      if (heroRef.current) {
        heroObserver.unobserve(heroRef.current);
      }
      if (contentRef.current) {
        contentObserver.unobserve(contentRef.current);
      }
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, []);

  const scrollToContact = () => {
    navigate("/");
    setTimeout(() => {
      const contactSection = document.getElementById('get-in-touch-section');
      if (contactSection) {
        contactSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 100);
  };

  const scrollToServices = () => {
    navigate("/");
    setTimeout(() => {
      const servicesSection = document.getElementById('services-section');
      if (servicesSection) {
        servicesSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 100);
  };

  const navigateToPage = (page) => {
    navigate(page);
  };

  const products = [
    {
      icon: <FiSmartphone />,
      title: "IoT Mobile Applications",
      description: "Native and cross-platform mobile apps for connected IoT experiences.",
      features: ["iOS IoT Apps", "Android Smart Apps", "React Native IoT", "Flutter Connected", "Smart UI/UX"],
      gradient: "from-cyan-500 to-blue-500",
      status: "Live",
    },
    {
      icon: <FiGlobe />,
      title: "Web IoT Platforms",
      description: "Scalable web applications and platforms for connected business growth.",
      features: ["Frontend IoT", "Connected Backend", "E-commerce IoT", "Progressive Web Apps"],
      gradient: "from-blue-500 to-purple-500",
      status: "Live",
    },
    {
      icon: <FiCpu />,
      title: "AI/ML IoT Solutions",
      description: "Intelligent systems powered by AI and machine learning for IoT networks.",
      features: ["Predictive IoT Analytics", "Computer Vision", "NLP IoT", "Smart Recommendation"],
      gradient: "from-purple-500 to-cyan-500",
      status: "Beta",
    },
    {
      icon: <FiDatabase />,
      title: "Enterprise IoT Software",
      description: "Custom software solutions for connected operations and productivity.",
      features: ["IoT ERP Systems", "Smart CRM", "Connected Supply Chain", "IoT Analytics"],
      gradient: "from-cyan-400 to-blue-400",
      status: "Live",
    },
  ];

  const technologies = [
    { name: "React IoT", category: "Frontend" },
    { name: "Node.js IoT", category: "Backend" },
    { name: "Python AI", category: "AI/ML" },
    { name: "TensorFlow IoT", category: "Machine Learning" },
    { name: "AWS IoT", category: "Cloud" },
    { name: "Docker IoT", category: "DevOps" },
    { name: "MongoDB IoT", category: "Database" },
    { name: "GraphQL IoT", category: "API" },
  ];

  const stats = [
    { value: "100+", label: "IoT Products", icon: <FiPackage /> },
    { value: "50K+", label: "Connected Users", icon: <FiSmartphone /> },
    { value: "1M+", label: "IoT Downloads", icon: <FiGlobe /> },
    { value: "95%", label: "Client Satisfaction", icon: <FiCheck /> },
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-purple-900 font-jakarta overflow-hidden">
        {/* Hero Section - Matching IoT Theme */}
        <section 
          ref={heroRef}
          className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-4 md:px-8 overflow-hidden min-h-screen"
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
            
            {/* Dark Blue/Black Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-blue-900/85 to-purple-900/80"></div>
            <div className="absolute inset-0 bg-blue-900/30 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/40 to-gray-900/70"></div>
            
            {/* IoT-themed particle overlay */}
            <div className="absolute inset-0">
              <div className="absolute top-20 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              <div className="absolute top-40 right-20 w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              <div className="absolute bottom-20 right-1/3 w-3 h-3 bg-cyan-300 rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
            </div>
          </div>

          {/* IoT Connection Lines */}
          <div className="absolute inset-0 overflow-hidden">
            <div className={`absolute top-1/4 left-1/4 w-32 h-0.5 bg-cyan-500/40 transition-all duration-1000 transform ${isHeroVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
            <div className={`absolute top-1/3 right-1/4 w-32 h-0.5 bg-blue-500/40 transition-all duration-1000 delay-200 transform ${isHeroVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
          </div>

          <div className="relative max-w-7xl mx-auto">
            <div className="text-center">
              {/* Package Icon with IoT Theme */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isHeroVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8 }}
                className="inline-block relative mb-6"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 flex items-center justify-center mx-auto backdrop-blur-sm border border-cyan-500/30">
                  <FiPackage className="w-12 h-12 md:w-16 md:h-16 text-cyan-400" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 animate-ping opacity-70"></div>
              </motion.div>

              {/* Main Heading */}
              <div className={`transition-all duration-700 ease-out transform ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                    IoT Tech Products
                  </span>
                </h1>
              </div>
              
              {/* Tagline */}
              <div className={`transition-all duration-700 ease-out delay-300 transform ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                  Innovative IoT software products and mobile applications designed for the connected, AI-driven world.
                </p>
              </div>

              {/* Tags */}
              <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-700 ease-out delay-500 transform ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                {["IoT Apps", "Web IoT", "AI Solutions", "Connected Software"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-cyan-500/20 text-cyan-300">
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 ease-out delay-700 transform ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                <button 
                  onClick={() => navigateToPage("/portfolio")}
                  className="group relative bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:opacity-90 whitespace-nowrap text-base md:text-lg font-semibold flex items-center justify-center gap-2"
                >
                  <span className="relative z-10">View IoT Products</span>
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
                
                <button 
                  onClick={scrollToContact}
                  className="group relative bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:bg-white/20 border border-white/20 whitespace-nowrap text-base md:text-lg font-semibold"
                >
                  <span className="relative z-10">Request IoT Demo</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <div ref={contentRef}>
          {/* IoT Circuit Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 right-20 w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
            <div className="absolute bottom-20 left-1/3 w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
            
            {/* Circuit Connections */}
            <div className={`absolute top-20 left-16 w-40 h-0.5 bg-cyan-500/20 transition-all duration-1000 ${isContentVisible ? 'opacity-100' : 'opacity-0'}`}></div>
            <div className={`absolute top-1/2 right-24 w-32 h-0.5 bg-blue-500/20 transition-all duration-1000 delay-200 ${isContentVisible ? 'opacity-100' : 'opacity-0'}`}></div>
          </div>

          {/* Stats Section */}
          <section className="py-12 md:py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
                    
                    <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center border border-gray-700/50 group-hover:border-cyan-500/30 transition-all duration-300">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                        <div className="text-cyan-400 text-xl">
                          {stat.icon}
                        </div>
                      </div>
                      <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
                        {stat.value}
                      </div>
                      <div className="text-cyan-300 text-sm md:text-base">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Products Section - Now with Consistent Height */}
          <section className="py-12 md:py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="text-center mb-12 md:mb-20"
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                    Our IoT Product Portfolio
                  </span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Cutting-edge IoT technology products driving digital transformation
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {products.map((product, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -10, transition: { duration: 0.3 } }}
                    className="group relative"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} rounded-2xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`}></div>
                    
                    {/* Added flex flex-col and min-h-full for consistent height */}
                    <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-700/50 group-hover:border-cyan-500/30 transition-all duration-500 h-full flex flex-col min-h-[450px]">
                      <div className="flex justify-between items-start mb-6">
                        <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${product.gradient}`}>
                          <div className="text-white text-2xl">
                            {product.icon}
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          product.status === 'Live' 
                            ? 'bg-green-500/20 text-green-300' 
                            : 'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {product.status}
                        </span>
                      </div>
                      
                      <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">
                        {product.title}
                      </h3>
                      
                      <p className="text-gray-400 mb-6">
                        {product.description}
                      </p>
                      
                      <div className="space-y-3 mb-6">
                        {product.features.map((feature, i) => (
                          <div key={i} className="flex items-center group/feature">
                            <FiCheck className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0 group-hover/feature:scale-110 transition-transform duration-300" />
                            <span className="text-gray-300 text-sm group-hover/feature:text-white transition-colors duration-300">{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Added mt-auto to push button to bottom */}
                      <div className="mt-auto pt-6 border-t border-gray-700/50">
                        <button 
                          onClick={() => navigateToPage("/portfolio")}
                          className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors group"
                        >
                          <span className="mr-2">View IoT Details</span>
                          <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Technologies Section */}
          <section className="py-12 md:py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="text-center mb-12 md:mb-20"
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                    IoT Technology Stack
                  </span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Modern technologies powering our innovative IoT products
                </p>
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isContentVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-300 group"
                  >
                    <div className="text-white font-medium mb-2">{tech.name}</div>
                    <div className="text-sm text-cyan-300">{tech.category}</div>
                    <div className="mt-3 h-1 w-12 mx-auto bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-12 md:py-20 px-4 md:px-8">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="relative rounded-3xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20"></div>
                
                <div className="relative bg-gray-900/40 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-gray-700/50">
                  <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                      Ready to Build Your Next IoT Product?
                    </h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                      Let's turn your innovative ideas into successful IoT digital products.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button 
                        onClick={scrollToContact}
                        className="group relative bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:opacity-90 whitespace-nowrap text-base md:text-lg font-semibold flex items-center justify-center gap-2"
                      >
                        <span className="relative z-10">Start IoT Project</span>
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
                      <Link to="/">
                        <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
                          Back to IoT Home
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </div>

        {/* IoT Back to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-500 hover:scale-110 hover:shadow-xl border border-white/20 backdrop-blur-sm group z-40"
          aria-label="Back to top"
        >
          <FiArrowRight className="w-6 h-6 rotate-90 group-hover:-translate-y-1 transition-transform duration-300" />
        </button>

        {/* Performance Optimizations */}
        <style jsx>{`
          video {
            -webkit-backface-visibility: hidden;
            -moz-backface-visibility: hidden;
            -webkit-transform: translate3d(0, 0, 0);
            -moz-transform: translate3d(0, 0, 0);
            filter: brightness(0.7) saturate(1.2) contrast(1.1);
          }
          
          @media (max-width: 768px) {
            video {
              filter: brightness(0.6) saturate(1.1);
            }
          }
          
          @media (prefers-reduced-motion: reduce) {
            .transition-all,
            .animate-pulse,
            .animate-bounce {
              transition: none;
              animation: none;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default TechProductPage;