import React, { useEffect, useState, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const GetInTouch = () => {
  const [sectionVisible, setSectionVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setTimeout(() => setSectionVisible(true), 100);
          setTimeout(() => setFormVisible(true), 300);
          setTimeout(() => setImageVisible(true), 500);
        } else {
          setSectionVisible(false);
          setFormVisible(false);
          setImageVisible(false);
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <section 
      ref={sectionRef}
      id="get-in-touch-section"
      className="relative w-full px-4 sm:px-6 md:px-10 py-10 sm:py-12 md:py-16 bg-gradient-to-br from-gray-900/95 via-blue-900/90 to-purple-900/85 text-white overflow-hidden font-jakarta"
    >
      {/* Dark Blue Overlay for consistency */}
      <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
      
      {/* Enhanced IoT Circuit Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-10 left-4 w-3 h-3 bg-cyan-400 rounded-full transition-all duration-1000 ${
          sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '0.5s'}}></div>
        <div className={`absolute bottom-10 right-4 w-3 h-3 bg-blue-400 rounded-full transition-all duration-1000 delay-300 ${
          sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '1s'}}></div>
        <div className={`absolute top-1/2 right-1/3 w-3 h-3 bg-purple-400 rounded-full transition-all duration-1000 delay-500 ${
          sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '1.5s'}}></div>
        <div className={`absolute top-1/4 left-1/3 w-2 h-2 bg-cyan-300 rounded-full transition-all duration-1000 delay-700 ${
          sectionVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-50'
        }`} style={{animationDelay: '2s'}}></div>
        
        {/* Enhanced Circuit Connections */}
        <div className={`absolute top-1/4 left-10 w-40 h-0.5 bg-cyan-500/30 transition-all duration-1000 transform ${
          sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
        <div className={`absolute bottom-1/4 right-10 w-32 h-0.5 bg-blue-500/30 transition-all duration-1000 delay-200 transform ${
          sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
        <div className={`absolute top-1/2 left-1/4 w-24 h-0.5 bg-purple-500/30 transition-all duration-1000 delay-400 transform ${
          sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}></div>
      </div>

      {/* Enhanced Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/60 via-blue-900/50 to-purple-900/40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/30 to-gray-900/50"></div>

      <div className={`relative max-w-7xl mx-auto bg-white/15 backdrop-blur-lg border border-white/20 p-2 rounded-2xl md:rounded-[25px] transition-all duration-700 ${
        sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        {/* IoT Circuit Border */}
        <div className="absolute -top-2 -left-2 w-8 h-0.5 bg-cyan-400 rounded-full opacity-60"></div>
        <div className="absolute -top-2 -right-2 w-8 h-0.5 bg-blue-400 rounded-full opacity-60"></div>
        <div className="absolute -bottom-2 -left-2 w-8 h-0.5 bg-purple-400 rounded-full opacity-60"></div>
        <div className="absolute -bottom-2 -right-2 w-8 h-0.5 bg-cyan-400 rounded-full opacity-60"></div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl md:rounded-[22px] p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
          
          {/* LEFT SIDE FORM */}
          <div className={`flex flex-col justify-between h-full transition-all duration-700 ease-out transform ${
            formVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Get In Touch
                </span>
              </h2>

              <div className={`mt-3 md:mt-4 transition-all duration-700 ease-out delay-200 transform ${
                formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}>
                <p className="text-gray-200 text-sm sm:text-base md:text-lg max-w-md">
                  Let's Discuss Your Project And Create Something Extraordinary 
                  Together. Get Your Free Consultation Today
                </p>
              </div>

              {/* Enhanced FORM */}
              <form onSubmit={handleSubmit} className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
                <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-700 ease-out delay-300 transform ${
                  formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}>
                  <div className="relative group">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Name"
                      required
                      className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-3 outline-none text-gray-100 placeholder-gray-200 transition-all duration-300 focus:border-cyan-400 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400/20 group-hover:border-cyan-400"
                    />
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-focus-within:w-full transition-all duration-300"></div>
                    {/* IoT connection dot */}
                    <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  <div className="relative group">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email"
                      required
                      className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-3 outline-none text-gray-100 placeholder-gray-200 transition-all duration-300 focus:border-blue-400 focus:bg-white/20 focus:ring-2 focus:ring-blue-400/20 group-hover:border-blue-400"
                    />
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-focus-within:w-full transition-all duration-300"></div>
                    {/* IoT connection dot */}
                    <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>

                <div className={`relative group transition-all duration-700 ease-out delay-400 transform ${
                  formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone Number"
                    required
                    className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-3 outline-none text-gray-100 placeholder-gray-200 transition-all duration-300 focus:border-purple-400 focus:bg-white/20 focus:ring-2 focus:ring-purple-400/20 group-hover:border-purple-400"
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400 group-focus-within:w-full transition-all duration-300"></div>
                  {/* IoT connection dot */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className={`relative group transition-all duration-700 ease-out delay-500 transform ${
                  formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}>
                  <textarea
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Message"
                    required
                    className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-3 outline-none text-gray-100 placeholder-gray-200 transition-all duration-300 focus:border-cyan-400 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400/20 group-hover:border-cyan-400 resize-none"
                  ></textarea>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 group-focus-within:w-full transition-all duration-300"></div>
                  {/* IoT connection dot */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Enhanced Submit Button */}
                <div className={`transition-all duration-700 ease-out delay-600 transform ${
                  formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}>
                  <button
                    type="submit"
                    className="group relative bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-8 sm:px-10 py-3 rounded-full flex items-center justify-center gap-2 font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-blue-400/30 hover:scale-105 active:scale-95 overflow-hidden w-full sm:w-auto border border-white/20 backdrop-blur-md"
                  >
                    <span className="relative z-10">Submit</span>
                    <FiArrowUpRight size={20} className="relative z-10 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    
                    {/* Button hover effect */}
                    <span className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    
                    {/* Button shine effect */}
                    <span className="absolute top-0 left-[-100%] w-1/2 h-full bg-white/30 skew-x-[-20deg] group-hover:left-[150%] transition-all duration-700"></span>
                    
                    {/* IoT connection dot */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* IoT Circuit Border */}
                    <div className="absolute -top-2 -left-2 w-6 h-0.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute -top-2 -right-2 w-6 h-0.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
                  </button>
                </div>
              </form>
            </div>

            {/* Enhanced Contact info - Mobile only */}
            <div className="mt-8 sm:hidden">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-r from-cyan-500/15 to-blue-500/15 p-4 rounded-xl backdrop-blur-lg border border-white/20 group">
                  <p className="text-xs text-gray-400">Email</p>
                  <p className="text-sm font-semibold text-gray-100">contact@vtax.com</p>
                  {/* IoT dot */}
                  <div className="w-3 h-3 bg-cyan-400 rounded-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="bg-gradient-to-r from-blue-500/15 to-purple-600/15 p-4 rounded-xl backdrop-blur-lg border border-white/20 group">
                  <p className="text-xs text-gray-400">Phone</p>
                  <p className="text-sm font-semibold text-gray-100">+1 (555) 123-4567</p>
                  {/* IoT dot */}
                  <div className="w-3 h-3 bg-blue-400 rounded-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced RIGHT SIDE IMAGE */}
          <div className={`rounded-xl md:rounded-[20px] overflow-hidden h-64 sm:h-80 md:h-96 lg:h-full transition-all duration-700 ease-out delay-200 transform ${
            imageVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-10 scale-95'
          }`}>
            <div className="relative w-full h-full group overflow-hidden border border-white/20">
              {/* Enhanced IoT Circuit Border Effect */}
              <div className="absolute inset-0 border-4 border-transparent group-hover:border-cyan-400/40 transition-all duration-500 rounded-xl md:rounded-[20px] z-10">
                <div className="absolute -top-2 -left-2 w-8 h-0.5 bg-cyan-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -top-2 -right-2 w-8 h-0.5 bg-blue-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
                <div className="absolute -bottom-2 -left-2 w-8 h-0.5 bg-purple-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300 delay-200"></div>
                <div className="absolute -bottom-2 -right-2 w-8 h-0.5 bg-cyan-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300 delay-300"></div>
              </div>

              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Contact"
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
              />
              
              {/* Enhanced IoT Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Enhanced Data flow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-blue-500/0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 rounded-xl md:rounded-[20px]"></div>
              
              {/* IoT Connection Points */}
              <div className="absolute top-4 left-4 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></div>
              <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300"></div>
              <div className="absolute bottom-4 left-4 w-3 h-3 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-400"></div>
              <div className="absolute bottom-4 right-4 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-500"></div>
              
              {/* Overlay content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-gray-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="text-white text-sm md:text-base flex items-center gap-2">
                  <span className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></span>
                  Let's build something amazing together!
                </p>
              </div>
              
              {/* Enhanced IoT connection lines */}
              <div className="absolute top-1/4 left-1/4 w-16 h-0.5 bg-cyan-400/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300"></div>
              <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;