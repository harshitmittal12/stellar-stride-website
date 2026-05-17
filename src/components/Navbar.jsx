import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Services', path: '/services' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled 
          ? 'py-3 bg-white/90 backdrop-blur-md shadow-lg' 
          : 'py-5 bg-white shadow-sm'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <img 
            src="/logo.png" 
            alt="Stellar Stride" 
            className={`transition-all duration-500 ${scrolled ? 'h-10' : 'h-12'} group-hover:scale-105`} 
          />
          <span className="flex flex-col">
            <span className="font-display font-bold text-xl md:text-2xl text-primary leading-none tracking-tight">
              Stellar Stride
            </span>
            <span className="text-[0.65rem] md:text-xs text-accent font-semibold tracking-[0.2em] mt-1">
              TECHSOLUTION
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => `
                relative font-display font-medium text-[15px] tracking-wide transition-colors duration-300
                ${isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'}
                after:absolute after:bottom-[-6px] after:left-0 after:h-[2px] after:bg-accent
                after:transition-all after:duration-300 after:ease-out
                ${isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'}
              `}
            >
              {link.name}
            </NavLink>
          ))}
          
          <Link 
            to="/contact" 
            className="ml-4 px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-full shadow-md hover:bg-secondary hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
          >
            Get a Quote
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-primary hover:text-accent transition-colors focus:outline-none" 
          onClick={toggleMenu}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-96 border-t border-gray-100 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col px-6 py-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `
                block py-3 font-display font-medium text-lg border-b border-gray-50 transition-colors duration-300
                ${isActive ? 'text-primary pl-2' : 'text-gray-700 hover:text-primary hover:pl-2'}
              `}
            >
              {link.name}
            </NavLink>
          ))}
          <Link 
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-6 mb-2 text-center w-full py-3 bg-primary text-white font-semibold rounded-full shadow-md hover:bg-secondary transition-colors"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
