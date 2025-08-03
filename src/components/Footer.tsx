import React from 'react';
import { Cloud, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-custom-colordark text-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg flex items-center justify-center">
                <Cloud className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">SKYMYST</span>
            </div>
            <p className="text-white leading-relaxed">
              Professional property management and hospitality services. 
              Your property, our expertise - maximizing returns while minimizing hassles.
            </p>
            <div className="flex items-center space-x-2 text-white">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Available 24/7 for Support</span>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 ">Services</h4>
            <ul className="space-y-3 text-white">
              <li><a href="#services" className="hover:text-white transition-colors">Airbnb Management</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Guest Communication</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Digital Marketing</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Property Setup</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Revenue Optimization</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Solutions For</h4>
            <ul className="space-y-3 text-white">
              <li><a href="#audience" className="hover:text-white transition-colors">Property Owners</a></li>
              <li><a href="#audience" className="hover:text-white transition-colors">Real Estate Investors</a></li>
              <li><a href="#audience" className="hover:text-white transition-colors">Hoteliers</a></li>
              <li><a href="#audience" className="hover:text-white transition-colors">Homestay Owners</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Contact Info</h4>
            <div className="space-y-4 text-white">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5" />
                <span>hello@skymyst.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5" />
                <span>India - Nationwide</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white text-sm">
              © 2025 SKYMYST. All rights reserved. | Sole Proprietorship Business
            </div>
            <div className="flex space-x-6 text-sm text-white">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;