import { useEffect, useState, ReactNode } from 'react';
import { ArrowRight, Star, TrendingUp, Zap } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  interface AnimatedDivProps {
    children: ReactNode;
    delay?: number;
    className?: string;
  }

  const AnimatedDiv = ({ children, delay = 0, className = '' }: AnimatedDivProps) => (
    <div 
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.6s ease-out ${delay}ms, transform 0.6s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
  return (
    <section className="pt-12 md:pt-16 pb-12 md:pb-16 md:px-12 bg-white relative overflow-hidden">
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .floating {
          animation: float 6s ease-in-out infinite;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>


<div className="absolute inset-0 overflow-hidden group">
        {/* Premium Gradient Background with Curves */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50/50 to-brand-primary/5 opacity-40" />
        
        {/* Curved Premium Gradient Elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-brand-primary/20 to-brand-light/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-tl from-brand-dark/15 to-brand-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-bl from-brand-light/15 to-transparent rounded-full blur-2xl"></div>
        </div>
        
        {/* Curved Overlay Shapes */}
        <div className="absolute inset-0">
          <svg className="absolute top-0 left-0 w-full h-full opacity-10" viewBox="0 0 1200 800" preserveAspectRatio="none">
            <path d="M0,400 Q300,200 600,400 T1200,400 L1200,0 L0,0 Z" fill="url(#gradient1)" />
            <path d="M0,800 Q400,600 800,800 T1200,600 L1200,800 Z" fill="url(#gradient2)" />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--brand-primary))" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(var(--brand-light))" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--brand-dark))" stopOpacity="0.2" />
                <stop offset="100%" stopColor="hsl(var(--brand-primary))" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        {/* Static Geometric Shapes - Only animate on hover */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-brand-primary/30 rounded-3xl rotate-45 hover:animate-spin-slow hover:border-brand-primary/60 transition-all duration-500" />
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-gradient-to-br from-brand-primary/20 to-brand-light/20 rounded-full hover:animate-float hover:scale-110 transition-transform duration-300" />
      </div>
      
      <div className="flex flex-col items-center justify-center px-10 pt-10 md:px-24">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center pt-6 md:pt-10">
          <div className="space-y-8" style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.8s ease-in-out' }}>
            <div className="space-y-4">
              <AnimatedDiv delay={100} className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium">
                <Star className="w-4 h-4" />
                <span className="text-black ">Trusted by 200+ Property Owners</span>
              </AnimatedDiv>
              <AnimatedDiv delay={200}>
                <h1 className="text-5xl sm:text-5xl lg:text-7xl  text-amber-900 leading-tight">
                  <span className="text-black inline-block hover:scale-105 transition-transform duration-300">Maximize </span>
                  <span className="block text-custom-color scale-105 transition-transform duration-300">Your Rental</span>
                  <span className="text-black inline-block hover:scale-105 transition-transform duration-300">Revenue</span>
                </h1>
              </AnimatedDiv>
              <AnimatedDiv delay={300}>
                <p className="text-lg sm:text-xl l text-gray-600 leading-relaxed ">
                 Professional vacation property management in India's fastest-growing market. 
                 <span className="font-semibold block text-custom-color text-xl sm:text-2xl  mt-2 transform transition-all duration-500 hover:translate-x-2">
                   We handle everything while you earn 40% more.
                 </span> 
                </p>
              </AnimatedDiv>
            </div>

            <AnimatedDiv delay={400} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center space-x-2 bg-custom-color text-white px-8 py-4 sm:py-2 rounded-2xl hover:bg-custom-colordark transition-all duration-300 transform hover:scale-105 font-semibold"
              >
                <span className='text-md sm:text-xl font-semibold'>Start Managing Today</span>
                <ArrowRight className="w-5 h-5 " />
              </a>
              <a 
                href="#services" 
                className="inline-flex items-center justify-center space-x-2 border-2 border-custom-color text-custom-color px-8 py-4 sm:py-2 rounded-2xl hover:bg-custom-colordark hover:text-white transition-all duration-300 font-semibold"
              >
                <span className='text-md sm:text-xl'>Explore Services</span>
              </a>
            </AnimatedDiv>

            <AnimatedDiv delay={500} className="flex flex-wrap justify-center sm:justify-center items-center gap-10 md:gap-20 pt-10 sm:pt-4">
              <div className="text-center">
                <div className="text-4xl font-semibold text-black">24/7</div>
                <div className="text-custom-color font-semibold">Guest Support</div>
              </div>
              <div className="text-center">
                <div className="flex items-center text-4xl font-semibold text-black">
                  <TrendingUp className="w-6 h-6 mr-1" />
                  40%
                </div>
                <div className="text-custom-color font-semibold">Revenue Increase</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-semibold text-black">100%</div>
                <div className="text-custom-color font-semibold">Transparency</div>
              </div>
            </AnimatedDiv>  
          </div>

          <div className="relative floating" style={{ animationDelay: '0.5s' }}>
            <div className="relative z-10 mt-8 md:mt-0 transform transition-all duration-1000 hover:scale-105">
              <img 
                src="https://images.unsplash.com/photo-1721322800607-8c38375eef04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Luxury vacation rental property" 
                className="rounded-2xl shadow-2xl w-full h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] object-cover"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'scale(1)' : 'scale(0.9)',
                  transition: 'opacity 1s ease-out, transform 1s ease-out',
                }}
              />
              {/* Enhanced Revenue Badge - Better positioning for all screens */}
              <div className="absolute top-4 right-4 lg:top-6 lg:right-6 xl:top-8 xl:right-8 bg-white p-3 lg:p-4 xl:p-5 rounded-xl lg:rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 hover:rotate-1 cursor-pointer max-w-[120px] lg:max-w-none">
                      <div className="flex items-center space-x-2 lg:space-x-3 text-black">
                        <Zap className="hover:animate-pulse flex-shrink-0" size={18} />
                        <div className="text-center lg:text-left">
                          <div className="font-bold text-base lg:text-lg xl:text-xl">+40%</div>
                          <div className="text-xs lg:text-sm opacity-90 whitespace-nowrap">Revenue</div>
                        </div>
                      </div>
                    </div>
                  
                  {/* Enhanced Rating Badge - Better positioning for all screens */}
                  <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 xl:bottom-8 xl:left-8 bg-white/95 backdrop-blur-sm p-3 lg:p-4 xl:p-5 rounded-xl lg:rounded-2xl shadow-2xl border border-gray-100 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 hover:-rotate-1 cursor-pointer max-w-[140px] lg:max-w-none">
                    <div className="flex items-center space-x-2 lg:space-x-3">
                      <div className="w-8 h-8 lg:w-10 lg:h-10 xl:w-12 xl:h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-lg lg:rounded-xl flex items-center justify-center hover:animate-pulse flex-shrink-0">
                        <Star className="text-white fill-current" size={16} />
                      </div>
                      <div className="text-center lg:text-left">
                        <div className="font-bold text-base lg:text-lg xl:text-xl text-gray-900">4.9/5</div>
                        <div className="text-xs lg:text-sm text-gray-600 whitespace-nowrap">Owner Rating</div>
                      </div>
                    </div>
                  </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-full h-full bg-gradient-to-br from-amber-200 to-amber-300 rounded-2xl -z-10"></div>
            
            <div 
              className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white p-2 sm:p-4 rounded-xl shadow-lg border border-amber-100 z-20"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'rotate(0deg) scale(1)' : 'rotate(-10deg) scale(0.8)',
                transition: 'opacity 0.8s ease-out 0.6s, transform 0.8s ease-out 0.6s',
              }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-amber-800 font-medium text-sm sm:text-base">Property Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;