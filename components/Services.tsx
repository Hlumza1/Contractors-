
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">What We Do</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Expert Kitchen Services</h3>
          <p className="text-gray-600 text-lg">
            From initial layout planning to the final coat of paint, we provide a comprehensive solution for your kitchen remodel.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group p-8 bg-gray-50 border border-gray-100 rounded-sm hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-white shadow-sm flex items-center justify-center text-amber-600 mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}

          {/* Special CTA card */}
          <div className="p-8 bg-gray-900 text-white rounded-sm flex flex-col justify-center text-center lg:text-left">
            <h4 className="text-2xl font-bold mb-4">Ready to start your journey?</h4>
            <p className="text-gray-400 mb-8">Schedule a site visit and get an accurate, itemized quote for your project.</p>
            <a 
              href="#contact" 
              className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-sm transition-colors w-full sm:w-auto"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
