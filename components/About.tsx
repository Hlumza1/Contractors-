
import React from 'react';
import { ArrowRight } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 order-2 lg:order-1">
            <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">Local Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">A Personal Approach to Kitchen Remodeling</h3>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                As a family-owned business operating near Sandton for over 12 years, we've seen how the kitchen has evolved from a closed utility room into the social epicenter of the modern South African home.
              </p>
              <p>
                We believe that premium craftsmanship shouldn't be reserved only for multi-million rand mansions. Every client we work with in Bryanston, Rivonia, and Fourways receives the same meticulous attention to detail and honest advice.
              </p>
              <p>
                Our philosophy is simple: Use the best local boards, the most reliable German hardware, and a team of dedicated installers who actually care about the final finish. We don't just renovate kitchens—we build the spaces where your family life happens.
              </p>
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-8">
              <div className="flex items-center gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" 
                  alt="Mark Thompson" 
                  className="w-20 h-20 rounded-full object-cover grayscale"
                />
                <div>
                  <h5 className="font-bold text-gray-900">Mark Thompson</h5>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Owner & Lead Contractor</p>
                </div>
              </div>
              <a 
                href="#contact" 
                className="group flex items-center gap-2 text-amber-600 font-bold uppercase tracking-widest text-xs hover:text-amber-700 transition-colors"
              >
                Learn about our process
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
          
          <div className="lg:w-1/2 order-1 lg:order-2 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <img 
                src="https://images.unsplash.com/photo-1620626011761-9963d7b6976a?auto=format&fit=crop&q=80&w=600" 
                alt="Modern cabinetry detail" 
                className="w-full h-[350px] object-cover rounded-sm shadow-md"
              />
              <div className="bg-amber-600 p-8 text-white rounded-sm shadow-xl">
                <span className="block text-4xl font-bold mb-1 italic">12+</span>
                <span className="text-xs uppercase tracking-[0.2em] font-bold">Years Serving Johannesburg</span>
              </div>
            </div>
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&q=80&w=600" 
                alt="Contemporary kitchen island" 
                className="w-full h-[450px] object-cover rounded-sm shadow-2xl relative z-10"
              />
              <img 
                src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=600" 
                alt="Luxury kitchen design" 
                className="w-full h-[250px] object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700 shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
