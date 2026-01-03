
import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      {/* Wood accent element */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-[#fdfaf6] -z-10 hidden lg:block"></div>
      
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Clients Say</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 border border-gray-100 shadow-sm relative hover:shadow-md transition-shadow">
              <div className="text-amber-500/20 absolute top-4 right-6">
                <Quote size={48} />
              </div>
              <p className="text-gray-700 mb-8 italic leading-relaxed relative z-10">
                "{t.text}"
              </p>
              <div>
                <h4 className="font-bold text-gray-900">{t.name}</h4>
                <p className="text-sm text-gray-500">{t.location}, GP</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-amber-50 rounded-sm border-l-4 border-amber-500 max-w-3xl">
          <p className="text-amber-900 font-medium">
            "We are committed to maintaining a 5-star reputation. Most of our work comes from word-of-mouth in Sandton, so your satisfaction is our priority."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
