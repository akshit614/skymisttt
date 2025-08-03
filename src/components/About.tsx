import React from 'react';
import { Target, Award, TrendingUp } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium">
                <Award className="w-4 h-4" />
                <span>About SKYMYST</span>
              </div>
              <h2 className="text-4xl lg:text-5xl text-amber-900 leading-tight">
                <span className="text-black">Building Trust Through</span>
                <span className="block text-custom-color">Professional Excellence</span>
              </h2>
            </div>

            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                SKYMYST is a comprehensive hospitality and property management service that provides 
                a one-stop solution for short-term rental property owners. We understand the challenges 
                of managing vacation rentals and have built our services to address every aspect of 
                property management.
              </p>
              <p>
                Our mission is to transform property management from a burden into a profitable, 
                hands-off investment. We handle everything from guest communications and maintenance 
                to marketing and revenue optimization, allowing property owners to focus on growing 
                their portfolios.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-amber-100 hover:shadow-lg transition-shadow">
                <Target className="w-8 h-8 text-custom-color mb-4" />
                <h4 className="text-xl font-semibold text-black mb-2">Our Vision</h4>
                <p className="text-gray-600">
                  To build a trusted and scalable brand that goes beyond personal branding to become 
                  the leading property management service in India.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-amber-100 hover:shadow-lg transition-shadow">
                <TrendingUp className="w-8 h-8 text-custom-color mb-4" />
                <h4 className="text-xl font-semibold text-black mb-2">Long-term Goal</h4>
                <p className="text-gray-600">
                  Transition from managing third-party properties to leasing land and developing 
                  our own short-term rental properties.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Professional property management team" 
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/20 to-transparent rounded-2xl"></div>
            
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl border border-amber-100">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-semibold text-black">Professional Service</div>
                  <div className="text-custom-color">Sole Proprietorship Business Model</div>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;