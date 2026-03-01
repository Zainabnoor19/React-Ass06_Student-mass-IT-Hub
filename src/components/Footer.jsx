import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import saylaniLogo from '../assets/Logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t-4 border-[#8dc63f] pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Brand & About */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-center md:items-start text-center md:text-left">
            <img src={saylaniLogo} alt="Saylani Logo" className="h-16 w-auto mb-6 grayscale hover:grayscale-0 transition-all duration-300" />
            <p className="text-slate-500 text-sm leading-relaxed">
              Saylani Welfare International Trust is working since 1999 to improve the lives of the less fortunate.
            </p>
            <div className="flex gap-4 mt-6">
              <Facebook size={18} className="text-[#0066b3] cursor-pointer hover:scale-110 transition-transform" />
              <Twitter size={18} className="text-[#0066b3] cursor-pointer hover:scale-110 transition-transform" />
              <Instagram size={18} className="text-[#0066b3] cursor-pointer hover:scale-110 transition-transform" />
              <Linkedin size={18} className="text-[#0066b3] cursor-pointer hover:scale-110 transition-transform" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-[#0066b3] font-black text-sm uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-600">
              <li><Link to="/home" className="hover:text-[#8dc63f] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#8dc63f] transition-colors">About Us</Link></li>
              <li><Link to="/lost-found-form" className="hover:text-[#8dc63f] transition-colors">Lost & Found</Link></li>
              <li><Link to="/volunteer-form" className="hover:text-[#8dc63f] transition-colors">Volunteer</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="text-center md:text-left">
            <h4 className="text-[#0066b3] font-black text-sm uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-600">
              <li><Link to="/complaint-form" className="hover:text-[#8dc63f] transition-colors">File a Complaint</Link></li>
              <li><Link to="/faq" className="hover:text-[#8dc63f] transition-colors">FAQs</Link></li>
              <li><Link to="/privacy" className="hover:text-[#8dc63f] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#8dc63f] transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="text-[#0066b3] font-black text-sm uppercase tracking-widest mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-center md:justify-start gap-3 text-slate-600 text-sm font-medium">
                <MapPin size={18} className="text-[#8dc63f]" />
                <span>A-25, Bahadurabad, Karachi</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3 text-slate-600 text-sm font-medium">
                <Phone size={18} className="text-[#8dc63f]" />
                <span>UAN: 111-729-526</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3 text-slate-600 text-sm font-medium">
                <Mail size={18} className="text-[#8dc63f]" />
                <span>info@saylaniwelfare.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-slate-200 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            © {currentYear} <span className="text-[#0066b3]">Saylani Student Portal</span>. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#8dc63f] rounded-full animate-pulse"></div>
            <span className="text-slate-400 text-[10px] font-black uppercase italic">Serving Humanity Everywhere</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;