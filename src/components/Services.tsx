import { useState, useEffect } from 'react';
import { Home, Megaphone, Users, Star, Clock, TrendingUp, ArrowRight } from 'lucide-react';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      // Show first item immediately
      setVisibleItems([0]);
      // Show remaining items with delay
      const timers = [1, 2].map(index => 
        setTimeout(() => {
          setVisibleItems(prev => [...prev, index]);
        }, index * 200)
      );
      return () => timers.forEach(clearTimeout);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const AnimatedSection = ({ children, index, className = '' }: { children: React.ReactNode, index: number, className?: string }) => (
    <div 
      className={className}
      style={{
        opacity: visibleItems.includes(index) ? 1 : 0,
        transform: visibleItems.includes(index) ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.6s ease-out ${index * 0.2}s, transform 0.6s ease-out ${index * 0.2}s`,
      }}
    >
      {children}
    </div>
  );

  const AnimatedFeature = ({ children, index, className = '' }: { children: React.ReactNode, index: number, className?: string }) => (
    <div 
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
        transition: `opacity 0.4s ease-out ${0.3 + index * 0.1}s, transform 0.4s ease-out ${0.3 + index * 0.1}s`,
      }}
    >
      {children}
    </div>
  );
  const services = [
    {
      icon: Home,
      title: "Full Airbnb & Vacation Rental Management",
      description: "Complete end-to-end management of your rental properties with professional expertise and 24/7 support.",
      features: [
        "Listing management across Airbnb, Booking.com, and Agoda",
        "24/7 guest communication and instant support",
        "Dynamic pricing and revenue optimization strategies",
        "Professional cleaning, maintenance, and staff coordination"
      ],
      image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200",
      color: "from-amber-600 to-amber-800"
    },
    {
      icon: Megaphone,
      title: "Social Media & Digital Marketing",
      description: "Comprehensive digital marketing strategies to maximize your property's visibility and drive more bookings.",
      features: [
        "Strategic Instagram, Facebook, and LinkedIn promotion",
        "Targeted advertising campaigns for maximum ROI",
        "Professional content creation and photography",
        "Guest testimonials and reputation management"
      ],
      image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=1200",
      color: "from-amber-700 to-amber-900"
    },
    {
      icon: Users,
      title: "Property Consultation & Setup",
      description: "Expert guidance to optimize your property for the short-term rental market and maximize guest satisfaction.",
      features: [
        "Complete new rental property setup assistance",
        "Interior design and guest experience optimization",
        "Legal compliance and regulatory advisory",
        "Market analysis and competitive positioning"
      ],
      image: "https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=1200",
      color: "from-amber-800 to-amber-950"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div 
          className="text-center mb-20"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.8s ease-out, transform 0.8s ease-out'
          }}
        >
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-6 py-3 rounded-full text-sm   font-semibold mb-6">
            <Star className="w-4 h-4" />
            <span>Our Premium Services</span>
          </div>
          <h2 className="text-4xl lg:text-5xl  text-black mb-6 leading-tight">
            Complete Vacation Rental
            <span className="block text-custom-color">Management Solutions</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            From listing management to guest experience, we provide comprehensive services 
            that maximize your property's potential and deliver exceptional returns on investment.
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <AnimatedSection key={index} index={index} className={`grid lg:grid-cols-2 gap-16 items-center ${
              index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
            }`}>
              {/* Image Section */}
              <div className={`relative group ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  
                  {/* Floating Icon */}
                  <div className="absolute top-8 left-8">
                    <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center shadow-xl`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-custom-color to-custom-color rounded-3xl -z-10 opacity-60"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-custom-color to-custom-color rounded-2xl -z-10 opacity-40"></div>
              </div>

              {/* Content Section */}
              <div className={`space-y-8 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div className="space-y-6">
                  <div className="inline-flex items-center space-x-2 bg-custom-color text-white px-4 py-2 rounded-full text-sm font-semibold">
                    <span>Service {index + 1}</span>
                  </div>
                  
                  <h3 className="text-3xl lg:text-4 xl font-semibold text-black leading-tight">
                    {service.title}
                  </h3>
                  
                  <p className="text-xl text-gray-700 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {service.features.map((feature, featureIndex) => (
                    <AnimatedFeature key={featureIndex} index={featureIndex}>
                      <div className="flex items-start space-x-4 group">
                      <div className="w-4 h-4 bg-gradient-to-r from-amber-600 to-amber-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <span className="text-lg text-gray-800 font-medium group-hover:text-amber-800 transition-colors">
                        {feature}
                      </span>
                      </div>
                    </AnimatedFeature>
                  ))}
                </div>

                {/* <div className="pt-6">
                  <button className="inline-flex items-center space-x-3 bg-gradient-to-r from-amber-700 to-amber-900 text-white px-8 py-4 rounded-2xl hover:from-amber-800 hover:to-amber-950 transition-all duration-300 transform hover:scale-105 shadow-xl font-semibold text-lg">
                    <span>Learn More</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div> */}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom Stats Section */}
        {/* <div 
          className="mt-24 bg-white border border-gray-100 rounded-3xl p-12"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.6s ease-out 0.6s, transform 0.6s ease-out 0.6s, box-shadow 0.3s ease-in-out',
            boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.05)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(0, 0, 0, 0.1)';
            e.currentTarget.style.transform = 'translateY(-5px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(0, 0, 0, 0.05)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
           <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div 
                className="w-16 h-16 bg-gradient-to-r from-amber-600 to-amber-800 rounded-2xl flex items-center justify-center mx-auto transition-all duration-500 hover:rotate-12 hover:scale-110"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'scale(1) rotate(0deg)' : 'scale(0.5) rotate(-30deg)',
                  transition: `opacity 0.6s ease-out 0.8s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.8s`
                }}
              >
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-3xl font-bold text-black">24/7</h4>
              <p className="text-lg text-gray-700 font-medium">Guest Support</p>
              <p className="text-gray-600">Round-the-clock guest communication and property monitoring</p>
            </div>
            
            <div className="space-y-4">
              <div 
                className="w-16 h-16 bg-gradient-to-r from-amber-700 to-amber-900 rounded-2xl flex items-center justify-center mx-auto transition-all duration-500 hover:rotate-12 hover:scale-110"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'scale(1) rotate(0deg)' : 'scale(0.5) rotate(-30deg)',
                  transition: `opacity 0.6s ease-out 1s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 1s`
                }}
              >
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-3xl font-bold text-black">30%+</h4>
              <p className="text-lg text-gray-700 font-medium">Revenue Increase</p>
              <p className="text-gray-600">Average revenue boost through our optimization strategies</p>
            </div>
            
            <div className="space-y-4">
              <div 
                className="w-16 h-16 bg-gradient-to-r from-amber-800 to-amber-950 rounded-2xl flex items-center justify-center mx-auto transition-all duration-500 hover:rotate-12 hover:scale-110"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'scale(1) rotate(0deg)' : 'scale(0.5) rotate(-30deg)',
                  transition: `opacity 0.6s ease-out 1.2s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 1.2s`
                }}
              >
                <Star className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-3xl font-bold text-black">100%</h4>
              <p className="text-lg text-gray-700 font-medium">Fully Managed</p>
              <p className="text-gray-600">Complete hands-off property management experience</p>
            </div>
          </div> 
        </div>*/}
      </div>
    </section>
  );
};

export default Services;