import { Calendar, Camera, Users, TrendingUp } from 'lucide-react';

export const ProcessSection = () => {
  const steps = [
    {
      icon: Calendar,
      title: "Free Consultation",
      description: "We assess your property and create a custom revenue strategy"
    },
    {
      icon: Camera,
      title: "Professional Setup",
      description: "Photography, listing optimization, and market positioning"
    },
    {
      icon: Users,
      title: "Guest Management",
      description: "24/7 communication, check-ins, and 5-star guest experiences"
    },
    {
      icon: TrendingUp,
      title: "Revenue Growth",
      description: "Continuous optimization and transparent monthly reporting"
    }
  ];

  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Simple Process,
            <span className="text-custom-color block">Maximum Results</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From consultation to cash flow, we make vacation rental management effortless
          </p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="text-amber-600" size={32} />
                </div>
                <div className="absolute -top-2 -right-8 w-8 h-8 bg-white border-2 border-custom-color rounded-full flex items-center justify-center font-bold text-custom-color">
                  {index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-48 w-full h-0.5 bg-custom-color/20 -translate-x-4"></div>
                )}  
              </div>
              <h3 className="font-semibold text-xl text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
