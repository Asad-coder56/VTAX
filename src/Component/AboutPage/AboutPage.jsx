import React, { useEffect, useState, useRef } from "react";
import { 
  FiTarget, 
  FiUsers, 
  FiGlobe, 
  FiAward, 
  FiCheck, 
  FiArrowRight,
  FiTrendingUp,
  FiHeart,
  FiShield,
  FiSun,   // <-- replace FiLightbulb with FiSun
  FiBriefcase,
  FiMapPin,
  FiCalendar
} from "react-icons/fi";

import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import videoSource from '../../assets/microchip artificial intelligence network Ai line circuit technology IOT Data abstract background 21922492 Stock Video at Vecteezy.mp4';
import teamMember1 from '../../assets/hero1.jpg';
import teamMember2 from '../../assets/hero2.jpg';
import teamMember3 from '../../assets/about.jpg';

const AboutPage = () => {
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
    navigate("/contact");
  };

  const values = [
    {
      icon: <FiTarget />,
      title: "Innovation First",
      description: "Pushing boundaries with cutting-edge IoT technology solutions.",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      icon: <FiUsers />,
      title: "Client-Centric",
      description: "Building solutions that truly address client needs and challenges.",
      gradient: "from-blue-500 to-purple-500"
    },
    {
      icon: <FiShield />,
      title: "Reliability",
      description: "Delivering consistent, dependable solutions you can trust.",
      gradient: "from-purple-500 to-cyan-500"
    },
    {
      icon: <FiTrendingUp />,
      title: "Growth Focused",
      description: "Driving measurable growth and digital transformation.",
      gradient: "from-cyan-400 to-blue-400"
    },
    {
      icon: <FiHeart />,
      title: "Passion",
      description: "Driven by passion for technology and innovation.",
      gradient: "from-blue-400 to-purple-400"
    },
  {
  icon: <FiSun />,
  title: "Creativity",
  description: "Creative problem-solving for complex challenges.",
  gradient: "from-purple-400 to-cyan-400"
}

  ];

  const milestones = [
    { year: "2020", title: "Company Founded", description: "Started our journey in IoT innovation" },
    { year: "2021", title: "First Major Project", description: "Completed 50+ IoT deployments" },
    { year: "2022", title: "Expansion", description: "Opened 3 new offices globally" },
    { year: "2023", title: "Award Winning", description: "Received Innovation Excellence Award" },
    { year: "2024", title: "Market Leader", description: "Serving 200+ enterprise clients" }
  ];

  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "CEO & Founder",
      image: teamMember1,
      bio: "15+ years in IoT technology and digital transformation",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      name: "Sarah Chen",
      role: "CTO",
      image: teamMember2,
      bio: "Expert in AI integration and smart systems development",
      gradient: "from-blue-500 to-purple-500"
    },
    {
      name: "Michael Rodriguez",
      role: "Head of Innovation",
      image: teamMember3,
      bio: "Pioneer in connected device ecosystems",
      gradient: "from-purple-500 to-cyan-500"
    }
  ];

  const stats = [
    { value: "5+", label: "Years Experience", icon: <FiCalendar />, delay: 0 },
    { value: "200+", label: "Clients Worldwide", icon: <FiBriefcase />, delay: 100 },
    { value: "50+", label: "Projects Completed", icon: <FiAward />, delay: 200 },
    { value: "24/7", label: "Support Available", icon: <FiShield />, delay: 300 }
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-purple-900 font-jakarta overflow-hidden">
        {/* Hero Section */}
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
              {/* Target Icon with IoT Theme */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isHeroVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8 }}
                className="inline-block relative mb-6"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 flex items-center justify-center mx-auto backdrop-blur-sm border border-cyan-500/30">
                  <FiTarget className="w-12 h-12 md:w-16 md:h-16 text-cyan-400" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 animate-ping opacity-70"></div>
              </motion.div>

              {/* Main Heading */}
              <div className={`transition-all duration-700 ease-out transform ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                    About VTAX
                  </span>
                </h1>
              </div>
              
              {/* Tagline */}
              <div className={`transition-all duration-700 ease-out delay-300 transform ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                  Pioneering IoT innovation and digital transformation for a smarter, connected future. 
                  Building tomorrow's technology today.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 ease-out delay-700 transform ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                <button 
                  onClick={scrollToContact}
                  className="group relative bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:opacity-90 whitespace-nowrap text-base md:text-lg font-semibold flex items-center justify-center gap-2"
                >
                  <span className="relative z-10">Get in Touch</span>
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
                  onClick={() => navigate("/services")}
                  className="group relative bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:bg-white/20 border border-white/20 whitespace-nowrap text-base md:text-lg font-semibold"
                >
                  <span className="relative z-10">Our Services</span>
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
                    className="group relative bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-300"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 mb-4">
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
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Our Story Section */}
          <section className="py-12 md:py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="bg-gray-800/30 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-gray-700/50"
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-5xl font-bold mb-6">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                      Our Story & Mission
                    </span>
                  </h2>
                  <p className="text-xl text-gray-300 max-w-4xl mx-auto">
                    Founded with a vision to bridge the gap between emerging technology and practical applications
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                  <div className="space-y-6">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Vision</h3>
                    <p className="text-gray-300 leading-relaxed">
                      To create a world where IoT technology seamlessly integrates with everyday life, 
                      making homes smarter, industries more efficient, and cities more sustainable. 
                      We envision a connected ecosystem where data drives innovation and improves quality of life.
                    </p>
                    <div className="space-y-4">
                      {[
                        "Global IoT standardization",
                        "Sustainable smart cities",
                        "Universal device connectivity",
                        "AI-powered automation"
                      ].map((item, index) => (
                        <div key={index} className="flex items-center">
                          <FiCheck className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0" />
                          <span className="text-gray-300">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Mission</h3>
                    <p className="text-gray-300 leading-relaxed">
                      To deliver innovative IoT solutions that transform businesses and enhance human experiences. 
                      We combine cutting-edge technology with deep industry expertise to solve complex challenges 
                      and drive digital transformation for our clients worldwide.
                    </p>
                    <div className="space-y-4">
                      {[
                        "Client-focused innovation",
                        "Sustainable technology solutions",
                        "Continuous learning & development",
                        "Ethical AI implementation"
                      ].map((item, index) => (
                        <div key={index} className="flex items-center">
                          <FiCheck className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0" />
                          <span className="text-gray-300">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Values Section */}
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
                    Our Core Values
                  </span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  The principles that guide our work and define our culture
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {values.map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative flex flex-col h-full"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} rounded-2xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`}></div>
                    
                    <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-700/50 group-hover:border-cyan-500/30 transition-all duration-500 h-full flex flex-col items-center text-center">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${value.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <div className="text-white text-2xl">
                          {value.icon}
                        </div>
                      </div>
                      
                      <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">
                        {value.title}
                      </h3>
                      
                      <p className="text-gray-400 flex-grow">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Timeline Section */}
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
                    Our Journey
                  </span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Milestones in our journey of innovation and growth
                </p>
              </motion.div>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500"></div>
                
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    animate={isContentVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                      <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-300">
                        <div className="text-cyan-400 font-bold text-xl mb-2">{milestone.year}</div>
                        <h3 className="text-white font-semibold text-lg mb-2">{milestone.title}</h3>
                        <p className="text-gray-400">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-500 border-4 border-gray-900"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Team Section */}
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
                    Leadership Team
                  </span>
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Meet the innovators driving our vision forward
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="group relative"
                  >
                    <div className="relative overflow-hidden rounded-2xl mb-6">
                      <div className="aspect-square overflow-hidden rounded-2xl">
                        <img 
                          src={member.image} 
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className={`absolute inset-0 bg-gradient-to-t ${member.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                    <div className="text-cyan-400 font-medium mb-3">{member.role}</div>
                    <p className="text-gray-400">{member.bio}</p>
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
                    <div className="inline-block mb-6">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 flex items-center justify-center mx-auto border border-cyan-400/30">
                        <FiTarget className="w-8 h-8 text-cyan-400" />
                      </div>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                      Ready to Innovate with Us?
                    </h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                      Join us in shaping the future of IoT technology and digital transformation.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button 
                        onClick={scrollToContact}
                        className="group relative bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:opacity-90 whitespace-nowrap text-base md:text-lg font-semibold flex items-center justify-center gap-2"
                      >
                        <span className="relative z-10">Partner with Us</span>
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
                          Back to Home
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </div>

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

export default AboutPage;