import React, { useState, useEffect, useRef } from "react";
import { FiGlobe, FiMenu, FiX, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import img from "../../assets/logo.png";

const Navbar = () => {
  const [isBusinessOpen, setIsBusinessOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("/");
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Set active link based on current route
  useEffect(() => {
    setActiveLink(location.pathname);
    
    // If on any business unit page, set business as active
    if (location.pathname.includes('/iot-solutions') || 
        location.pathname.includes('/photography-media') ||
        location.pathname.includes('/digital-wellbeing') ||
        location.pathname.includes('/tech-products')) {
      setActiveLink('/business');
    }
  }, [location]);

  const navLinks = [
    { id: "home", label: "Home", path: "/" },
    { id: "about", label: "About", path: "/about" },
    { id: "business", label: "Business Units", hasDropdown: true },
    { id: "contact", label: "Contact", path: "/contact" },
  ];

  const businessUnits = [
    { 
      name: "IoT Solutions", 
      path: "/iot-solutions",
      color: "from-cyan-400 to-blue-400",
      description: "Smart connected devices and automation"
    },
    { 
      name: "Photography & Media", 
      path: "/photography-media",
      color: "from-blue-400 to-purple-400",
      description: "Professional photography and video services"
    },
    { 
      name: "Digital Well-being", 
      path: "/digital-wellbeing",
      color: "from-purple-400 to-cyan-400",
      description: "Digital wellness and mental health solutions"
    },
    { 
      name: "Tech Products", 
      path: "/tech-products",
      color: "from-cyan-400 to-purple-400",
      description: "Cutting-edge technology products"
    },
  ];

  // Handle scroll effect for navbar background
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsBusinessOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle responsive menu
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Handle navigation to different pages
  const handleNavigation = (path) => {
    setActiveLink(path);
    navigate(path);
    setIsBusinessOpen(false);
    setIsMobileMenuOpen(false);
  };

  // Handle business unit navigation
  const handleBusinessUnitClick = (path) => {
    setActiveLink('/business');
    navigate(path);
    setIsBusinessOpen(false);
    setIsMobileMenuOpen(false);
  };

  // Check if current page is a business unit
  const isBusinessUnitPage = () => {
    return businessUnits.some(unit => unit.path === location.pathname);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-jakarta ${
          scrolled
            ? "bg-gradient-to-r from-gray-900/95 via-blue-900/95 to-purple-900/95 shadow-lg py-2 backdrop-blur-lg border-b border-white/10"
            : "bg-gradient-to-r from-gray-900 via-blue-900/90 to-purple-900/90 py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-shrink-0 group"
            >
              <button 
                onClick={() => handleNavigation('/')}
                className="flex items-center gap-3 cursor-pointer bg-transparent border-none outline-none"
              >
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-md border border-cyan-400/30 flex items-center justify-center overflow-hidden group-hover:border-cyan-400/50 transition-all duration-300">
                  <img
                    src={img}
                    alt="Company Logo"
                    className="w-10 h-10 object-cover p-1"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/40?text=V";
                    }}
                  />
                  {/* IoT connection dot */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-lg tracking-tight bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">VTAX</span>
                  <span className="text-[10px] text-gray-400">Innovating Tomorrow</span>
                </div>
              </button>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center justify-center flex-1 px-4">
              <div className="flex items-center space-x-1 lg:space-x-2">
                {navLinks.map((link) => (
                  <div key={link.id} className="relative">
                    {link.hasDropdown ? (
                      <div ref={dropdownRef} className="relative">
                        <button
                          onClick={() => setIsBusinessOpen(!isBusinessOpen)}
                          className={`flex items-center px-3 lg:px-4 py-2 rounded-lg font-medium transition-all duration-300 group ${
                            activeLink === '/business' || isBusinessUnitPage()
                              ? "bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-300 border border-cyan-400/20"
                              : "text-gray-300 hover:text-cyan-200 hover:bg-white/5"
                          }`}
                        >
                          {link.label}
                          <motion.span
                            animate={{ rotate: isBusinessOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="ml-1"
                          >
                            {isBusinessOpen ? (
                              <FiChevronUp className="w-4 h-4" />
                            ) : (
                              <FiChevronDown className="w-4 h-4" />
                            )}
                          </motion.span>
                          {/* IoT connection dot */}
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </button>

                        {/* Business Units Dropdown */}
                        <AnimatePresence>
                          {isBusinessOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute top-full left-0 mt-2 w-64 bg-gray-900/95 backdrop-blur-lg rounded-xl shadow-2xl border border-cyan-500/30 overflow-hidden z-50"
                            >
                              <div className="p-3">
                                <div className="flex items-center gap-2 px-3 py-2 mb-2">
                                  <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                                  <span className="text-sm text-cyan-300 font-medium">Our Business Units</span>
                                </div>
                                {businessUnits.map((unit, index) => (
                                  <motion.button
                                    key={unit.path}
                                    onClick={() => handleBusinessUnitClick(unit.path)}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className={`group relative w-full text-left p-3 text-gray-300 hover:text-white transition-all duration-300 hover:bg-gradient-to-r hover:from-gray-800/50 hover:to-cyan-900/30 rounded-lg mb-1 ${
                                      location.pathname === unit.path ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20' : ''
                                    }`}
                                  >
                                    <div className="flex items-start">
                                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${unit.color} mr-3 mt-1 group-hover:scale-125 transition-transform duration-300`}></div>
                                      <div className="flex-1">
                                        <div className="text-sm font-medium">{unit.name}</div>
                                        <div className="text-xs text-gray-400 mt-1">{unit.description}</div>
                                      </div>
                                    </div>
                                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-500"></div>
                                  </motion.button>
                                ))}
                              </div>
                              {/* IoT circuit border effect */}
                              <div className="absolute -top-1 -left-1 w-3 h-0.5 bg-cyan-400 rounded-full"></div>
                              <div className="absolute -top-1 -right-1 w-3 h-0.5 bg-blue-400 rounded-full"></div>
                              <div className="absolute -bottom-1 -left-1 w-3 h-0.5 bg-purple-400 rounded-full"></div>
                              <div className="absolute -bottom-1 -right-1 w-3 h-0.5 bg-cyan-400 rounded-full"></div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleNavigation(link.path)}
                        className={`relative px-3 lg:px-4 py-2 rounded-lg font-medium transition-all duration-300 group ${
                          activeLink === link.path
                            ? "bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-300 border border-cyan-400/20"
                            : "text-gray-300 hover:text-cyan-200 hover:bg-white/5"
                        }`}
                      >
                        {link.label}
                        {/* IoT connection dot */}
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        {/* Active indicator */}
                        {activeLink === link.path && (
                          <div className="absolute bottom-0 left-1/2 w-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 -translate-x-1/2 rounded-full"></div>
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right side - Language & Mobile Menu Toggle */}
            <div className="flex items-center space-x-3">
              {/* Language Selector */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex items-center px-3 lg:px-4 py-1.5 lg:py-2 border border-cyan-400/30 rounded-full text-white hover:bg-cyan-500/10 backdrop-blur-sm transition-all duration-300 group"
              >
                <FiGlobe className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                <span className="text-sm lg:text-base">EN</span>
              </motion.button>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm border border-cyan-400/20 flex items-center justify-center group"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiX className="w-6 h-6 text-white" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiMenu className="w-6 h-6 text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>
                {/* IoT connection dot */}
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* IoT circuit lines animation */}
        <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent transition-all duration-1000 ${
          scrolled ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-gradient-to-b from-gray-900 via-blue-900/95 to-purple-900/95 text-white z-50 md:hidden shadow-2xl overflow-y-auto font-jakarta border-l border-cyan-400/20"
            >
              <div className="p-6">
                {/* Mobile Header */}
                <div className="flex items-center justify-between mb-8">
                  <button
                    onClick={() => handleNavigation('/')}
                    className="flex items-center gap-3 cursor-pointer group bg-transparent border-none"
                  >
                    <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-md border border-cyan-400/30 flex items-center justify-center overflow-hidden">
                      <img
                        src={img}
                        alt="Logo"
                        className="w-10 h-10 object-cover p-1"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://via.placeholder.com/40?text=V";
                        }}
                      />
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full"></div>
                    </div>
                    <div className="flex flex-col">
                      <h2 className="font-bold text-xl bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent tracking-tight">Vtax</h2>
                      <p className="text-cyan-300/80 text-xs">Innovating Tomorrow</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group"
                  >
                    <FiX className="w-5 h-5" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </div>

                {/* IoT Circuit Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent mb-6"></div>

                {/* Mobile Navigation Links */}
                <div className="space-y-2 mb-8">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {link.hasDropdown ? (
                        <div className="space-y-2">
                          <button
                            onClick={() => setIsBusinessOpen(!isBusinessOpen)}
                            className={`w-full flex items-center justify-between p-4 rounded-xl backdrop-blur-sm transition-all duration-300 group ${
                              activeLink === '/business' || isBusinessUnitPage()
                                ? "bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20"
                                : "bg-white/5 hover:bg-white/10 border border-white/10"
                            }`}
                          >
                            <span className="font-medium text-white flex items-center gap-2">
                              <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                              Business Units
                            </span>
                            <motion.span
                              animate={{ rotate: isBusinessOpen ? 180 : 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <FiChevronDown className="w-5 h-5" />
                            </motion.span>
                          </button>

                          <AnimatePresence>
                            {isBusinessOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="ml-4 space-y-2 border-l-2 border-cyan-500/30 pl-4">
                                  {businessUnits.map((unit, idx) => (
                                    <motion.button
                                      key={unit.path}
                                      onClick={() => handleBusinessUnitClick(unit.path)}
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: idx * 0.05 }}
                                      className={`block w-full text-left p-3 rounded-lg transition-all duration-300 group ${
                                        location.pathname === unit.path
                                          ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300"
                                          : "bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white"
                                      }`}
                                    >
                                      <div className="flex items-start">
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${unit.color} mr-3 mt-1`}></div>
                                        <div>
                                          <div className="text-sm font-medium">{unit.name}</div>
                                          <div className="text-xs text-gray-400 mt-1">{unit.description}</div>
                                        </div>
                                      </div>
                                    </motion.button>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleNavigation(link.path)}
                          className={`block w-full text-left p-4 rounded-xl transition-all duration-300 group ${
                            activeLink === link.path
                              ? "bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-300 border border-cyan-400/20"
                              : "bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10"
                          }`}
                        >
                          <span className="font-medium flex items-center gap-2">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                            {link.label}
                          </span>
                        </button>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Get In Touch Button */}
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleNavigation('/contact')}
                  className="w-full mt-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:opacity-90 group relative"
                >
                  <span className="relative z-10">Get In Touch</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  {/* IoT connection dot */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from going under fixed navbar */}
      <div className={`h-16 ${scrolled ? 'h-14' : 'h-16'}`}></div>
    </>
  );
};

export default Navbar;