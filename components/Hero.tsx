
import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background with cinematic overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=90&w=2400" 
          alt="Luxury Johannesburg Kitchen" 
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-sm mb-8 animate-fade-in">
            <span className="text-[10px] font-bold uppercase tracking-widest">Sandton's #1 Kitchen Contractor</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.05] tracking-tight">
            Crafting the Heart <br /> 
            <span className="text-amber-500 italic font-serif">of Your Home.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl leading-relaxed font-light">
            Luxury kitchen renovations that blend modern aesthetics with South African lifestyle. Bespoke cabinetry, premium stone, and expert installation in Sandton.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <a 
              href="#contact" 
              className="group bg-amber-600 hover:bg-amber-700 text-white px-10 py-5 rounded-sm font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-2xl shadow-amber-900/30"
            >
              Start Your Inquiry
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#portfolio" 
              className="px-10 py-5 text-white border border-white/30 hover:bg-white/10 hover:border-white transition-all font-bold text-lg backdrop-blur-sm"
            >
              View Recent Projects
            </a>
          </div>
        </div>
      </div>

      {/* Decorative scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">Discover</span>
        <ChevronDown size={20} className="text-amber-500" />
      </div>

      {/* Trust Stats */}
      <div className="hidden lg:flex absolute bottom-0 right-0 bg-white/5 backdrop-blur-xl border-l border-t border-white/10 p-10 gap-12 items-center">
        {[
          { label: 'Completed', val: '450+', unit: 'Kitchens' },
          { label: 'Hardware', val: '10', unit: 'Year Guarantee' },
          { label: 'Quality', val: '5/5', unit: 'User Rating' }
        ].map((stat, i) => (
          <div key={i} className="flex flex-col border-l border-amber-600/30 pl-6 first:border-0 first:pl-0">
            <span className="text-white font-bold text-3xl mb-1">{stat.val}</span>
            <span className="text-gray-400 text-[10px] uppercase tracking-widest font-bold whitespace-nowrap">{stat.unit}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
