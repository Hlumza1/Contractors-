
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { WHY_CHOOSE_US } from '../constants';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-gray-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-32 h-32 border-t-2 border-l-2 border-amber-600 opacity-50"></div>
            <img 
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800" 
              alt="Work in progress" 
              className="relative z-10 w-full rounded-sm grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-10 -right-10 bg-amber-600 p-8 hidden md:block">
              <span className="block text-4xl font-bold">100%</span>
              <span className="text-xs uppercase tracking-wider font-semibold">Satisfaction Guaranteed</span>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-3">The Specialist Difference</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-8">Why Homeowners in Sandton Trust Us</h3>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              We aren't a corporate franchise. We're local contractors who take pride in every joint, handle, and hinge we install. Our reputation is built on reliability.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-y-6 gap-x-12">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-1 text-amber-500">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-gray-200 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-sm">
              <p className="text-sm italic text-gray-400">
                "We focus on the small details that make a big difference in the long run. No shortcuts, no hidden costs – just honest craftsmanship."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-[1px] bg-amber-600"></div>
                <span className="text-xs font-bold uppercase tracking-widest text-white">Lead Contractor</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
