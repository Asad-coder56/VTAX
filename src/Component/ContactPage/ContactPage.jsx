import React, { useEffect, useState, useRef } from "react";
import { 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiMessageSquare, 
  FiSend,
  FiClock,
  FiGlobe,
  FiCheckCircle,
  FiArrowRight,
  FiUser,
  FiFileText
} from "react-icons/fi";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import videoSource from '../../assets/microchip artificial intelligence network Ai line circuit technology IOT Data abstract background 21922492 Stock Video at Vecteezy.mp4';

const ContactPage = () => {
  const [isHeroVisible, setIsHeroVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [isContentVisible, setIsContentVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <FiMail />,
      title: "Email Address",
      details: ["info@vtax.com", "support@vtax.com"],
      gradient: "from-cyan-500 to-blue-500",
      action: "mailto:info@vtax.com"
    },
    {
      icon: <FiPhone />,
      title: "Phone Numbers",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
      gradient: "from-blue-500 to-purple-500",
      action: "tel:+15551234567"
    },
    {
      icon: <FiMapPin />,
      title: "Office Locations",
      details: ["123 Innovation Street", "San Francisco, CA 94107"],
      gradient: "from-purple-500 to-cyan-500",
      action: "https://maps.google.com"
    },
    {
      icon: <FiClock />,
      title: "Working Hours",
      details: ["Mon - Fri: 9:00 - 18:00", "Sat: 10:00 - 14:00"],
      gradient: "from-cyan-400 to-blue-400"
    }
  ];

  const services = [
    "IoT Solutions Consultation",
    "Technical Support",
    "Project Quotation",
    "Partnership Inquiries",
    "Media & Press",
    "Career Opportunities"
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
              {/* Message Icon with IoT Theme */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isHeroVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8 }}
                className="inline-block relative mb-6"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 flex items-center justify-center mx-auto backdrop-blur-sm border border-cyan-500/30">
                  <FiMessageSquare className="w-12 h-12 md:w-16 md:h-16 text-cyan-400" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 animate-ping opacity-70"></div>
              </motion.div>

              {/* Main Heading */}
              <div className={`transition-all duration-700 ease-out transform ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                    Get in Touch
                  </span>
                </h1>
              </div>
              
              {/* Tagline */}
              <div className={`transition-all duration-700 ease-out delay-300 transform ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                  Connect with our IoT experts. Let's discuss how we can transform your business with cutting-edge technology solutions.
                </p>
              </div>

              {/* Tags */}
              <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-700 ease-out delay-500 transform ${
                textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                {["24/7 Support", "Quick Response", "Expert Consultation", "Free Quote"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-cyan-500/20 text-cyan-300">
                    {tag}
                  </span>
                ))}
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

          {/* Contact Info Cards */}
          <section className="py-12 md:py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
              >
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${info.gradient} rounded-2xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`}></div>
                    
                    <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-700/50 group-hover:border-cyan-500/30 transition-all duration-500 h-full text-center">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${info.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <div className="text-white text-2xl">
                          {info.icon}
                        </div>
                      </div>
                      
                      <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">
                        {info.title}
                      </h3>
                      
                      <div className="space-y-2">
                        {info.details.map((detail, i) => (
                          <div key={i} className="text-gray-300">
                            {detail}
                          </div>
                        ))}
                      </div>
                      
                      {info.action && (
                        <a 
                          href={info.action} 
                          target={info.action.includes('http') ? "_blank" : "_self"}
                          rel="noopener noreferrer"
                          className="inline-block mt-6 text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                          <span className="flex items-center justify-center gap-2">
                            Contact <FiArrowRight className="w-4 h-4" />
                          </span>
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Contact Form Section */}
          <section className="py-12 md:py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                {/* Contact Form */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={isContentVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <div className="bg-gray-800/30 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-gray-700/50">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Send Us a Message
                      </h2>
                      <p className="text-gray-300">
                        Fill out the form and our team will get back to you within 24 hours.
                      </p>
                    </div>

                    {isSubmitted ? (
                      <div className="text-center py-12">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-green-500/20 to-cyan-500/20 mb-6">
                          <FiCheckCircle className="w-10 h-10 text-green-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Message Sent Successfully!</h3>
                        <p className="text-gray-300 mb-6">
                          Thank you for contacting us. We'll get back to you shortly.
                        </p>
                        <button
                          onClick={() => setIsSubmitted(false)}
                          className="text-cyan-400 hover:text-cyan-300"
                        >
                          Send another message
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-gray-300 mb-2">
                              <span className="flex items-center gap-2">
                                <FiUser className="w-4 h-4" />
                                Your Name *
                              </span>
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              required
                              className="w-full bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-all duration-300"
                              placeholder="John Doe"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-gray-300 mb-2">
                              <span className="flex items-center gap-2">
                                <FiMail className="w-4 h-4" />
                                Email Address *
                              </span>
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                              className="w-full bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-all duration-300"
                              placeholder="john@example.com"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-gray-300 mb-2">
                              <span className="flex items-center gap-2">
                                <FiPhone className="w-4 h-4" />
                                Phone Number
                              </span>
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="w-full bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-all duration-300"
                              placeholder="+1 (555) 000-0000"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-gray-300 mb-2">
                              <span className="flex items-center gap-2">
                                <FiFileText className="w-4 h-4" />
                                Subject *
                              </span>
                            </label>
                            <input
                              type="text"
                              name="subject"
                              value={formData.subject}
                              onChange={handleInputChange}
                              required
                              className="w-full bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-all duration-300"
                              placeholder="Project Inquiry"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-gray-300 mb-2">
                            <span className="flex items-center gap-2">
                              <FiMessageSquare className="w-4 h-4" />
                              Your Message *
                            </span>
                          </label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            required
                            rows={6}
                            className="w-full bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-all duration-300 resize-none"
                            placeholder="Tell us about your project or inquiry..."
                          />
                        </div>

                        <button
                          type="submit"
                          className="group relative w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-8 py-4 rounded-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 font-semibold flex items-center justify-center gap-2"
                        >
                          <span className="relative z-10">Send Message</span>
                          <FiSend className="w-5 h-5 relative z-10 transform group-hover:translate-x-1 transition-transform duration-300" />
                          <span className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-700 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        </button>
                      </form>
                    )}
                  </div>
                </motion.div>

                {/* Services & Info */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={isContentVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="space-y-8"
                >
                  <div className="bg-gray-800/30 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50">
                    <h3 className="text-2xl font-bold text-white mb-6">
                      What We Can Help With
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {services.map((service, index) => (
                        <div key={index} className="flex items-center p-3 bg-gray-900/30 rounded-lg">
                          <FiCheckCircle className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0" />
                          <span className="text-gray-300">{service}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-800/30 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50">
                    <h3 className="text-2xl font-bold text-white mb-6">
                      Why Choose VTAX
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                          <FiGlobe className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-semibold mb-1">Global Expertise</h4>
                          <p className="text-gray-400 text-sm">IoT solutions implemented across 20+ countries</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                          <FiClock className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-semibold mb-1">24/7 Support</h4>
                          <p className="text-gray-400 text-sm">Round-the-clock technical assistance</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                          <FiCheckCircle className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-semibold mb-1">Certified Experts</h4>
                          <p className="text-gray-400 text-sm">Industry-certified IoT specialists</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl p-8 border border-cyan-500/20">
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Need Immediate Assistance?
                    </h3>
                    <p className="text-gray-300 mb-6">
                      For urgent inquiries, call our support line directly.
                    </p>
                    <a 
                      href="tel:+15551234567" 
                      className="inline-flex items-center justify-center w-full bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg border border-white/20 transition-all duration-300 group"
                    >
                      <FiPhone className="w-5 h-5 mr-3" />
                      <span className="font-semibold">Call Now: +1 (555) 123-4567</span>
                      <FiArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Map & Location Section */}
          <section className="py-12 md:py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isContentVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="bg-gray-800/30 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-700/50"
              >
                <div className="grid md:grid-cols-3">
                  {/* Location Info */}
                  <div className="md:col-span-1 p-8 md:p-10">
                    <h3 className="text-2xl font-bold text-white mb-6">Visit Our Office</h3>
                    <div className="space-y-6">
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                          <FiMapPin className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-semibold mb-1">Headquarters</h4>
                          <p className="text-gray-400">123 Innovation Street</p>
                          <p className="text-gray-400">San Francisco, CA 94107</p>
                          <p className="text-gray-400">United States</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                          <FiClock className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-semibold mb-1">Business Hours</h4>
                          <p className="text-gray-400">Monday - Friday: 9:00 AM - 6:00 PM</p>
                          <p className="text-gray-400">Saturday: 10:00 AM - 2:00 PM</p>
                          <p className="text-gray-400">Sunday: Closed</p>
                        </div>
                      </div>
                      <a 
                        href="https://maps.google.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity duration-300 mt-4"
                      >
                        <FiMapPin className="w-5 h-5 mr-3" />
                        Get Directions
                      </a>
                    </div>
                  </div>
                  
                  {/* Map Placeholder */}
                  <div className="md:col-span-2 bg-gradient-to-br from-gray-900 to-blue-900 min-h-[400px] relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 flex items-center justify-center mx-auto mb-6">
                          <FiMapPin className="w-10 h-10 text-cyan-400" />
                        </div>
                        <h4 className="text-white text-xl font-semibold mb-2">Interactive Map</h4>
                        <p className="text-gray-400 max-w-md mx-auto">
                          Map integration would be here. Connect your preferred map service.
                        </p>
                      </div>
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

export default ContactPage;