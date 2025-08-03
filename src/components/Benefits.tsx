
import React from 'react';
import { DollarSign, Clock, Shield, BarChart3 } from 'lucide-react';

export const BenefitsSection = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: "Higher Revenue",
      description: "Average 40% increase in booking revenue through optimized pricing and marketing",
      stat: "40%+"
    },
    {
      icon: Clock,
      title: "Time Freedom",
      description: "Complete hands-off management. Focus on other investments while we handle everything",
      stat: "24/7"
    },
    {
      icon: Shield,
      title: "Risk Protection",
      description: "Comprehensive guest screening, property insurance, and damage protection",
      stat: "100%"
    },
    {
      icon: BarChart3,
      title: "Performance Tracking",
      description: "Detailed analytics and monthly reports to track your property's performance",
      stat: "Real-time"
    }
  ];

  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="  text-4xl md:text-5xl text-gray-900 mb-8">
              Why Property Owners
              <span className="text-brand-primary block text-custom-color">Choose SKYMYST</span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              We transform vacation properties into profitable, hassle-free investments 
              through expert management and proven strategies.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-custom-color rounded-lg flex items-center justify-center">
                      <benefit.icon className="text-white " size={24} />
                    </div>
                    <span className="font-semibold text-2xl text-custom-color">{benefit.stat}</span>
                  </div>
                  <h3 className="font-semibold text-xl text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Property owner reviewing analytics"
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
