
import React from 'react';
import { Mail, Phone, MapPin, ClipboardList, ExternalLink, MessageSquare } from 'lucide-react';
import { SERVICE_AREAS } from '../constants';

// REPLACE THIS URL WITH YOUR ACTUAL GOOGLE FORM LINK
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";

const ContactForm: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:w-1/3">
            <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">Get in Touch</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Ready to Transform Your Kitchen?</h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 flex items-center justify-center text-amber-600 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Phone & WhatsApp</h5>
                  <p className="text-gray-600">082 123 4567</p>
                  <p className="text-gray-400 text-sm">Mon - Fri, 8am - 5pm</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 flex items-center justify-center text-amber-600 shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Email</h5>
                  <p className="text-gray-600">info@sandtonkitchens.co.za</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 flex items-center justify-center text-amber-600 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Service Area</h5>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {SERVICE_AREAS.map(area => (
                      <span key={area} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-sm">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column: Google Form CTA */}
          <div className="lg:w-2/3">
            <div className="bg-gray-900 text-white p-8 md:p-16 rounded-sm relative overflow-hidden shadow-2xl">
              {/* Background Accent */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              
              <div className="relative z-10 text-center lg:text-left">
                <div className="w-16 h-16 bg-amber-600 flex items-center justify-center rounded-sm mb-8 mx-auto lg:mx-0">
                  <ClipboardList size={32} className="text-white" />
                </div>
                
                <h4 className="text-3xl md:text-4xl font-bold mb-6">Start Your Project Inquiry</h4>
                <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-2xl">
                  To give you the most accurate quote and design advice, we've prepared a brief questionnaire. 
                  Tell us about your space, your style preferences, and your budget goals.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <a 
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white px-10 py-5 font-bold text-lg flex items-center justify-center gap-3 transition-all rounded-sm shadow-lg shadow-amber-900/20 group"
                  >
                    Open Project Questionnaire
                    <ExternalLink size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                  
                  <span className="text-gray-500 font-medium hidden sm:inline">or</span>
                  
                  <a 
                    href="https://wa.me/27821234567" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-amber-500 hover:text-amber-400 font-bold transition-colors"
                  >
                    <MessageSquare size={18} />
                    Chat on WhatsApp
                  </a>
                </div>
                
                <div className="mt-12 pt-8 border-t border-white/10 grid sm:grid-cols-3 gap-6">
                  {[
                    "Takes less than 3 mins",
                    "Direct to the owner",
                    "Response within 24h"
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2 justify-center lg:justify-start">
                      <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                      <span className="text-xs uppercase tracking-widest font-bold text-gray-500">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <p className="mt-6 text-center text-gray-500 text-sm">
              We respect your privacy. Your information is only used to contact you regarding your kitchen renovation project.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
