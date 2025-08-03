import React from 'react';
import { Users, Building, Hotel, MapPin } from 'lucide-react';

const TargetAudience = () => {
  const audiences = [
    {
      icon: Users,
      title: "Individual Property Owners",
      description: "Property owners struggling with managing Airbnb & vacation rental listings",
      pain: "Time-consuming guest management and maintenance coordination",
      solution: "Complete property management with 24/7 support"
    },
    {
      icon: Building,
      title: "Real Estate Investors",
      description: "Investors looking to enter the short-term rental market",
      pain: "Lack of expertise in hospitality and revenue optimization",
      solution: "Professional setup and revenue maximization strategies"
    },
    {
      icon: Hotel,
      title: "Hoteliers & Hospitality",
      description: "Hotel owners seeking better digital presence and guest management",
      pain: "Outdated marketing strategies and limited online visibility",
      solution: "Modern digital marketing and social media management"
    },
    {
      icon: MapPin,
      title: "Homestay Owners",
      description: "Homestay owners in tourist regions",
      pain: "Seasonal bookings and inconsistent revenue streams",
      solution: "Year-round marketing and dynamic pricing optimization"
    }
  ];

  return (
    <section id="audience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Users className="w-4 h-4" />
            <span>Who We Serve</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-amber-900 mb-6">
            <span className="text-black">Tailored Solutions for</span>
            <span className="block text-custom-color">Every Property Owner</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            We understand that different property owners face unique challenges. 
            Our solutions are designed to address the specific needs of each market segment.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {audiences.map((audience, index) => (
            <div 
              key={index}
              className="group bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-custom-color rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <audience.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-black mb-3">{audience.title}</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">{audience.description}</p>
                  
                  <div className="space-y-4">
                    <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
                      <div className="text-sm font-medium text-red-800 mb-1">Challenge:</div>
                      <div className="text-red-700">{audience.pain}</div>
                    </div>
                    
                    <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-lg">
                      <div className="text-sm font-medium text-green-800 mb-1">Our Solution:</div>
                      <div className="text-green-700">{audience.solution}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="mt-16 bg-white border-2 border-amber-200 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-black mb-4">Ready to Transform Your Property Management?</h3>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join hundreds of property owners who have increased their revenue by 30% with our professional management services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="bg-amber-700 text-white px-8 py-4 rounded-full hover:bg-amber-800 transition-colors font-bold"
            >
              Get Free Consultation
            </a>
            <a 
              href="#services" 
              className="border-2 border-amber-700 text-amber-700 px-8 py-4 rounded-full hover:bg-amber-700 hover:text-white transition-colors font-bold"
            >
              View All Services
            </a>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default TargetAudience;