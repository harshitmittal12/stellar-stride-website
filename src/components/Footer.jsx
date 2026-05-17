import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, MessageCircle, Share2, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-[#051626] text-gray-300 overflow-hidden pt-20 pb-10 border-t border-white/10">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 flex flex-col items-start">
            <Link to="/" className="flex items-center gap-3 group mb-6">
              <img 
                src="/logo.png" 
                alt="Stellar Stride" 
                className="h-10 transition-transform duration-500 group-hover:scale-105 brightness-0 invert" 
              />
              <span className="flex flex-col">
                <span className="font-display font-bold text-xl text-white leading-none tracking-tight">
                  Stellar Stride
                </span>
                <span className="text-[0.65rem] text-accent font-semibold tracking-[0.2em] mt-1">
                  TECHSOLUTION
                </span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 mb-8 leading-relaxed">
              Empowering businesses with enterprise-grade scalable technology, cutting-edge software solutions, and comprehensive IT services.
            </p>
            <div className="flex gap-4">
              {[Globe, MessageCircle, Share2].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:-translate-y-1 transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:ml-auto">
            <h3 className="text-white font-display font-bold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Services', path: '/services' },
                { name: 'Contact Us', path: '/contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path} className="text-gray-400 text-sm hover:text-white flex items-center group transition-colors">
                    <ArrowRight size={14} className="mr-2 text-accent opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-white font-display font-bold text-lg mb-6 relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              {['Web Development', 'Mobile Apps', 'Cloud Solutions', 'Cyber Security'].map((service, idx) => (
                <li key={idx}>
                  <Link to="/services" className="text-gray-400 text-sm hover:text-white flex items-center group transition-colors">
                    <ArrowRight size={14} className="mr-2 text-accent opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-white font-display font-bold text-lg mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent rounded-full"></span>
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 text-sm text-gray-400 group">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex flex-shrink-0 items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                  <MapPin size={18} />
                </div>
                <span className="mt-1">123 Innovation Drive, Tech Park,<br/>City, State 45678</span>
              </li>
              <li className="flex items-center gap-4 text-sm text-gray-400 group">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex flex-shrink-0 items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                  <Phone size={18} />
                </div>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-4 text-sm text-gray-400 group">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex flex-shrink-0 items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                  <Mail size={18} />
                </div>
                <span>contact@stellarstride.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Giant Watermark & Copyright */}
        <div className="relative pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 overflow-hidden">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03]">
            <h2 className="text-[10vw] font-display font-black leading-none whitespace-nowrap text-white">STELLAR STRIDE</h2>
          </div>

          <p className="relative z-10">&copy; {new Date().getFullYear()} Stellar Stride Techsolution. All Rights Reserved.</p>
          <div className="relative z-10 flex gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
