
import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, MapPin } from 'lucide-react';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">Our Work</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Recently Completed Renovations</h3>
          </div>
          <p className="text-gray-600 md:text-right max-w-sm">
            High-end craftsmanship across Sandton's premier suburbs. Every project is a testament to our quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="group relative h-[450px] overflow-hidden rounded-sm cursor-pointer shadow-lg bg-gray-200"
            >
              <img 
                src={project.imageUrl} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                loading="lazy"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"></div>
              
              {/* Content Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex items-center gap-2 text-amber-500 text-xs font-bold uppercase tracking-widest mb-3 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <MapPin size={14} />
                  {project.location}
                </div>
                <h4 className="text-2xl font-bold text-white mb-6 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                  {project.title}
                </h4>
                <div className="flex items-center justify-between">
                  <a 
                    href="#contact" 
                    className="text-white text-sm font-bold flex items-center gap-2 group/btn hover:text-amber-500 transition-colors"
                  >
                    Discuss a project like this
                    <ExternalLink size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="#contact" 
            className="inline-block text-gray-900 font-bold border-b-2 border-amber-600 pb-1 hover:text-amber-600 transition-colors"
          >
            Looking for something specific? Contact us.
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
