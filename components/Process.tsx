
import React from 'react';
import { PROCESS_STEPS } from '../constants';

const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">Workflow</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">How We Renovate Your Kitchen</h3>
          <p className="text-gray-600 text-lg">
            We follow a structured 4-step process to ensure your project is delivered on time, within budget, and to the highest standards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={idx} className="relative group">
              {/* Connector line for desktop */}
              {idx < 3 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-[2px] bg-gray-100 z-0"></div>
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-gray-50 flex items-center justify-center text-amber-600 rounded-full border border-gray-100 group-hover:bg-amber-600 group-hover:text-white transition-all duration-500 mb-8 shadow-sm">
                  {step.icon}
                </div>
                <div className="absolute -top-4 bg-white px-2 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Step 0{idx + 1}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed px-4">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 p-10 bg-gray-900 text-white rounded-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h4 className="text-2xl font-bold mb-2">Want to see a real timeline for your home?</h4>
            <p className="text-gray-400">Get a custom schedule based on your specific kitchen requirements.</p>
          </div>
          <a 
            href="#contact" 
            className="whitespace-nowrap bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-sm font-bold transition-all"
          >
            Book a Site Visit
          </a>
        </div>
      </div>
    </section>
  );
};

export default Process;
