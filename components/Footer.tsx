
import React from 'react';
import { Facebook, Instagram, MessageCircle, ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { NAV_LINKS, SERVICE_AREAS } from '../constants';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-amber-600 flex items-center justify-center rounded-sm">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="font-bold text-xl tracking-tight">SANDTON KITCHENS</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-8">
              High-end kitchen transformations for modern Johannesburg homes. Built on a foundation of reliability and bespoke craftsmanship.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full hover:bg-amber-600 hover:scale-110 transition-all">
                <Facebook size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full hover:bg-amber-600 hover:scale-110 transition-all">
                <Instagram size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-amber-500">Navigation</h4>
            <ul className="space-y-4 text-gray-400">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-amber-600 transition-all"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-amber-500">Service Area</h4>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-gray-400 text-sm">
              {SERVICE_AREAS.map(area => (
                <li key={area} className="flex items-center gap-2">
                  <MapPin size={12} className="text-gray-600" />
                  {area}
                </li>
              ))}
              <li className="col-span-2 text-xs italic text-gray-500 mt-2">+ Surrounding Northern Suburbs</li>
            </ul>
          </div>
          
          <div className="bg-white/5 p-8 rounded-sm border border-white/10">
            <h4 className="text-lg font-bold mb-4">Direct Support</h4>
            <div className="space-y-4 mb-8">
              <a href="tel:+27821234567" className="flex items-center gap-3 text-gray-300 hover:text-amber-500 transition-colors">
                <Phone size={16} className="text-amber-600" />
                082 123 4567
              </a>
              <a href="mailto:info@sandtonkitchens.co.za" className="flex items-center gap-3 text-gray-300 hover:text-amber-500 transition-colors">
                <Mail size={16} className="text-amber-600" />
                info@sandtonkitchens.co.za
              </a>
            </div>
            <a 
              href="https://wa.me/27821234567" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 px-4 rounded-sm font-bold transition-all shadow-xl shadow-black/20"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-gray-500 text-xs">
            <p>© {new Date().getFullYear()} Sandton Kitchen Specialists. All Rights Reserved.</p>
            <p className="mt-1">Reg: 2024/123456/07 | Gauteng, South Africa</p>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex gap-4">
              <img src="https://img.icons8.com/color/48/000000/mastercard.png" className="h-6 opacity-40 grayscale hover:grayscale-0 transition-all cursor-help" title="Safe Payments" alt="Mastercard" />
              <img src="https://img.icons8.com/color/48/000000/visa.png" className="h-6 opacity-40 grayscale hover:grayscale-0 transition-all cursor-help" title="Safe Payments" alt="Visa" />
            </div>
            <button 
              onClick={scrollToTop}
              className="w-12 h-12 bg-white/5 flex items-center justify-center border border-white/10 hover:border-amber-600 hover:bg-amber-600/10 hover:text-amber-600 transition-all group"
              aria-label="Back to top"
            >
              <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
