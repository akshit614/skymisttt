import React, { useState, useEffect } from 'react';
import { Menu, X, Cloud, Home, Users, Info, Phone } from 'lucide-react';
// /import logo from 'logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {/* <div className="w-10 h-10 bg-gradient-to-br from-amber-700 to-amber-900 rounded-lg flex items-center justify-center">
              <img className="w-6 h-6 text-white" src='logo1.png'/>
            </div> */}
              <img className="w-40 h-12 text-custom-color" src='logo1.png'/>
            <span className="text-2xl font-bold text-amber-700">SKYMYST</span>
          </div>
          <nav className={`${isScrolled ? 'hidden' : 'hidden md:flex'} items-center space-x-8`}>
            <a href="#services" className="text-amber-800 hover:text-amber-600 transition-colors font-medium">Services</a>
            <a href="#about" className="text-amber-800 hover:text-amber-600 transition-colors font-medium">About</a>
            <a href="#audience" className="text-amber-800 hover:text-amber-600 transition-colors font-medium">Solutions</a>
            <a href="#contact" className="bg-amber-700 text-white px-6 py-2 rounded-full hover:bg-amber-800 transition-colors font-medium">Get Started</a>
          </nav>

          <button 
            className={`${isScrolled ? 'block' : 'md:hidden'} text-amber-800`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Sliding Menu */}
        <div className={`fixed top-0 right-0 h-full w-80 bg-white backdrop-blur-md shadow-2xl border-l border-amber-100 transform transition-transform duration-300 ease-in-out z-50 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-6 bg-white backdrop-blur-sm h-full">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-700 to-amber-900 rounded-lg flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-amber-700">SKYMYST</span>
              </div>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="text-amber-800 hover:text-amber-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <nav className="space-y-6 bg-white p-4 rounded-xl shadow-lg">
              <a 
                href="#services" 
                className="flex items-center space-x-3 text-custom-color hover:text-custom-colordark transition-colors font-medium text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                <Home className="w-5 h-5" />
                <span>Services</span>
              </a>
              <a 
                href="#about" 
                className="flex items-center space-x-3 text-custom-color hover:text-custom-colordark transition-colors font-medium text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                <Info className="w-5 h-5" />
                <span>About</span>
              </a>
              <a 
                href="#audience" 
                className="flex items-center space-x-3 text-custom-color hover:text-custom-colordark transition-colors font-medium text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                <Users className="w-5 h-5" />
                <span>Solutions</span>
              </a>
              <a 
                href="#contact" 
                className="flex items-center space-x-3 bg-custom-color  hover:bg-custom-colordark text-white px-6 py-3 rounded-full transition-colors font-medium text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                <Phone className="w-5 h-5" />
                <span>Get Started</span>
              </a>
            </nav>
          </div>
        </div>
        
        {/* Overlay */}
        {isMenuOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsMenuOpen(false)}
          ></div>
        )}
      </div>
    </header>
  );
};

export default Header;