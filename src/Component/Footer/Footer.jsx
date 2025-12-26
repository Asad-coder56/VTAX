import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { 
  FiTwitter, 
  FiFacebook, 
  FiInstagram, 
  FiLinkedin, 
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUp,
  FiGlobe,
  FiShield,
  FiSmartphone,
  FiHeart,
  FiPackage
} from "react-icons/fi";
import { 
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaTiktok,
  FaGithub
} from "react-icons/fa6";
import img from "../../assets/logo.png";

export default function Footer() {
  const [sectionVisible, setSectionVisible] = useState(false);
  const [leftVisible, setLeftVisible] = useState(false);
  const [rightVisible, setRightVisible] = useState(false);
  const [bottomVisible, setBottomVisible] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setTimeout(() => setSectionVisible(true), 100);
          setTimeout(() => setLeftVisible(true), 300);
          setTimeout(() => setRightVisible(true), 500);
          setTimeout(() => setBottomVisible(true), 700);
        }
        // Don't hide on scroll out
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      if (footerRef.current) {
        observer.unobserve(footerRef.current);
      }
    };
  }, []);

  const socialIcons = [
    { 
      icon: <FaXTwitter />, 
      href: "https://twitter.com", 
      color: "hover:text-cyan-400", 
      delay: 100 
    },
    { 
      icon: <FaFacebookF />, 
      href: "https://facebook.com", 
      color: "hover:text-blue-500", 
      delay: 200 
    },
    { 
      icon: <FaInstagram />, 
      href: "https://instagram.com", 
      color: "hover:text-purple-500", 
      delay: 300 
    },
    { 
      icon: <FaLinkedinIn />, 
      href: "https://linkedin.com", 
      color: "hover:text-cyan-500", 
      delay: 400 
    },
    { 
      icon: <FaYoutube />, 
      href: "https://youtube.com", 
      color: "hover:text-red-500", 
      delay: 500 
    },
    { 
      icon: <FaTiktok />, 
      href: "https://tiktok.com", 
      color: "hover:text-pink-400", 
      delay: 600 
    }
  ];

  const ourServices = [
    { 
      name: "IoT Solutions", 
      icon: <FiGlobe />, 
      path: "/iot-solutions",
      delay: 100 
    },
    { 
      name: "Digital Wellbeing", 
      icon: <FiHeart />, 
      path: "/digital-wellbeing",
      delay: 200 
    },
    { 
      name: "Tech Products", 
      icon: <FiPackage />, 
      path: "/tech-products",
      delay: 300 
    },
    { 
      name: "Photography & Media", 
      icon: <FiSmartphone />, 
      path: "/photography-media",
      delay: 400 
    }
  ];

  const companyLinks = [
    { name: "Home", path: "/", delay: 100 },
    { name: "Services", path: "#services", delay: 200 },
    { name: "About", path: "#about", delay: 300 },
    { name: "Contact", path: "#contact", delay: 400 }
  ];

  const bottomLinks = [
    { name: "Privacy Policy", path: "/privacy", delay: 100 },
    { name: "Terms of Service", path: "/terms", delay: 200 },
    { name: "Cookie Policy", path: "/cookies", delay: 300 },
    { name: "Accessibility", path: "/accessibility", delay: 400 }
  ];

  const scrollToSection = (sectionId, e) => {
    if (sectionId.startsWith('#')) {
      e.preventDefault();
      const section = document.getElementById(sectionId.substring(1));
      if (section) {
        section.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  return (
    <footer 
      ref={footerRef}
      id="footer-section"
      className="relative w-full bg-gradient-to-br from-gray-900 via-blue-900/50 to-purple-900/30 font-jakarta text-white overflow-hidden"
    >
      {/* IoT Circuit Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-4 w-3 h-3 bg-cyan-400 rounded-full transition-all duration-1000 ${
          sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '0.5s'}}></div>
        <div className={`absolute bottom-1/4 right-4 w-3 h-3 bg-blue-400 rounded-full transition-all duration-1000 delay-300 ${
          sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '1s'}}></div>
        
        {/* Circuit Connections */}
        <div className={`absolute top-1/4 left-10 w-40 h-0.5 bg-cyan-500/20 transition-all duration-1000 transform ${
          sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
        <div className={`absolute bottom-1/3 right-10 w-32 h-0.5 bg-blue-500/20 transition-all duration-1000 delay-200 transform ${
          sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
      </div>

      <div className={`relative w-full px-4 sm:px-6 md:px-8 lg:px-20 py-10 md:py-14 transition-all duration-700 ${
        sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto">
          
          {/* LEFT SECTION - Logo + Description */}
          <div className={`flex flex-col gap-6 transition-all duration-700 ease-out transform ${
            leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="flex items-center gap-3 group">
              {/* Logo Image Container with IoT Effect */}
              <div className={`relative w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center overflow-hidden transition-all duration-700 ease-out delay-200 transform ${
                leftVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-5 scale-95'
              }`}>
                <img
                  src={img}
                  alt="VTAX Logo"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* IoT Circuit Border on Hover */}
                <div className="absolute inset-0 border-2 border-transparent rounded-xl md:rounded-2xl group-hover:border-cyan-400/30 transition-all duration-500">
                  <div className="absolute -top-1 -left-1 w-3 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -top-1 -right-1 w-3 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
                </div>
              </div>
              
              {/* Company Name */}
              <div className={`transition-all duration-700 ease-out delay-300 transform ${
                leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
              }`}>
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  VTAX
                </h2>
                <p className="text-sm text-gray-400">Innovating Tomorrow</p>
              </div>
            </div>
            
            {/* Description */}
            <div className={`transition-all duration-700 ease-out delay-400 transform ${
              leftVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base max-w-md">
                Building innovative IoT solutions and digital transformations for a smarter future. Connecting technology with purpose.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300 group">
                <FiMail className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm md:text-base group-hover:text-cyan-300 transition-colors duration-300">
                  info@vtax.com
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 group">
                <FiPhone className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm md:text-base group-hover:text-blue-300 transition-colors duration-300">
                  +1 (555) 123-4567
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 group">
                <FiMapPin className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm md:text-base group-hover:text-purple-300 transition-colors duration-300">
                  123 Innovation Street
                </span>
              </div>
            </div>

            {/* SOCIAL ICONS with IoT Animation */}
            <div className="flex items-center gap-4 md:gap-5 mt-2">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`relative text-xl md:text-2xl cursor-pointer transition-all duration-300 transform hover:scale-125 hover:-translate-y-1 ${social.color} group ${
                    leftVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                  style={{ transitionDelay: `${500 + social.delay}ms` }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="relative z-10">
                    {social.icon}
                  </div>
                  {/* IoT Connection Dot */}
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT SECTIONS - Our Services + Company */}
          <div className={`md:col-span-2 flex flex-col sm:flex-row justify-between gap-8 sm:gap-12 md:gap-16 transition-all duration-700 ease-out transform ${
            rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            {/* Our Services */}
            <div className="space-y-4 group">
              <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-4 relative inline-block text-gray-200">
                Our Services
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-500"></span>
              </h3>
              <ul className="space-y-2 md:space-y-3">
                {ourServices.map((service, index) => (
                  <li 
                    key={index}
                    className={`text-gray-200 hover:text-cyan-300 cursor-pointer transition-all duration-300 transform hover:translate-x-2 group relative ${
                      rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'
                    }`}
                    style={{ transitionDelay: `${600 + service.delay}ms` }}
                  >
                    <Link 
                      to={service.path} 
                      className="flex items-center gap-2"
                    >
                      <span className="text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                        {service.icon}
                      </span>
                      {service.name}
                    </Link>
                    {/* IoT Connection Dot */}
                    <div className="absolute left-0 top-1/2 w-2 h-2 bg-cyan-400 rounded-full -translate-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div className="space-y-4 group">
              <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-4 relative inline-block text-gray-200">
                Company
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-500"></span>
              </h3>
              <ul className="space-y-2 md:space-y-3">
                {companyLinks.map((link, index) => (
                  <li 
                    key={index}
                    className={`text-gray-200 hover:text-cyan-300 cursor-pointer transition-all duration-300 transform hover:translate-x-2 group relative ${
                      rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'
                    }`}
                    style={{ transitionDelay: `${700 + link.delay}ms` }}
                  >
                    {link.path.startsWith('#') ? (
                      <button
                        onClick={(e) => scrollToSection(link.path, e)}
                        className="text-left w-full bg-transparent border-none p-0"
                      >
                        {link.name}
                      </button>
                    ) : (
                      <Link to={link.path}>
                        {link.name}
                      </Link>
                    )}
                    {/* IoT Connection Dot */}
                    <div className="absolute left-0 top-1/2 w-2 h-2 bg-blue-400 rounded-full -translate-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Subscription */}
            <div className="space-y-4 group">
              <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-4 relative inline-block text-gray-200">
                Stay Updated
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400 group-hover:w-full transition-all duration-500"></span>
              </h3>
              <p className="text-gray-200 text-sm mb-4">
                Subscribe to our newsletter for the latest in IoT innovation
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-200 focus:outline-none focus:border-cyan-400 transition-all duration-300"
                />
                <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* IoT Circuit Divider */}
        <div className={`relative w-full my-8 md:my-10 transition-all duration-700 ease-out delay-800 transform ${
          bottomVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent"></div>
          <div className="absolute left-1/4 top-1/2 w-3 h-3 bg-cyan-400 rounded-full -translate-y-1/2"></div>
          <div className="absolute right-1/4 top-1/2 w-3 h-3 bg-blue-400 rounded-full -translate-y-1/2"></div>
        </div>

        {/* BOTTOM BAR */}
        <div className={`relative w-full bg-white/5 backdrop-blur-md border border-white/10 text-gray-100 text-sm py-4 px-4 md:px-20 flex flex-col md:flex-row justify-between items-center gap-4 transition-all duration-700 ease-out transform ${
          bottomVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* IoT Circuit Connection */}
          <div className={`absolute -top-2 left-1/2 w-20 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 transition-all duration-1000 delay-900 transform ${
            bottomVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}></div>
          
          <div className={`transition-all duration-700 ease-out delay-900 transform ${
            bottomVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}>
            <p>© 2024 VTAX. All rights reserved</p>
          </div>
          
          <div className={`flex flex-wrap justify-center gap-3 md:gap-4 transition-all duration-700 ease-out delay-1000 transform ${
            bottomVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}>
            {bottomLinks.map((link, index) => (
              <React.Fragment key={index}>
                <Link
                  to={link.path}
                  className="text-gray-100 hover:text-cyan-300 cursor-pointer transition-all duration-300 relative group bg-transparent border-none text-sm"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
                </Link>
                {index < bottomLinks.length - 1 && (
                  <span className="text-gray-600 hidden md:inline">•</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
      
      {/* IoT Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-500 hover:scale-110 hover:shadow-xl border border-white/20 backdrop-blur-sm group z-50 ${
          sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        aria-label="Back to top"
      >
        <FiArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform duration-300" />
        {/* IoT Connection Dot */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </button>
    </footer>
  );
}