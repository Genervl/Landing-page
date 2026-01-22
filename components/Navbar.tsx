
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NavLinkProps } from '../types';

const NavLink: React.FC<NavLinkProps> = ({ href, label, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="text-slate-500 hover:text-slate-900 font-bold text-sm transition-all px-4 py-2 hover:bg-slate-50 rounded-xl whitespace-nowrap"
  >
    {label}
  </a>
);

const Logo: React.FC<{ className?: string }> = ({ className = "h-8" }) => (
  <div className={`flex items-center gap-1 ${className}`}>
    <span className="text-2xl font-black tracking-tighter text-black">Next</span>
    <svg viewBox="0 0 100 100" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="10" fill="#E11D48" />
      <path d="M50 25C63.8071 25 75 36.1929 75 50C75 54.8961 73.5855 59.4623 71.1444 63.3031" stroke="#E11D48" strokeWidth="8" strokeLinecap="round" />
      <path d="M50 10C72.0914 10 90 27.9086 90 50C90 57.8337 87.7466 65.1415 83.8436 71.3031" stroke="#E11D48" strokeWidth="8" strokeLinecap="round" />
      <path d="M50 25C36.1929 25 25 36.1929 25 50C25 63.8071 36.1929 75 50 75" stroke="#E11D48" strokeWidth="8" strokeLinecap="round" />
      <path d="M50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90" stroke="#E11D48" strokeWidth="8" strokeLinecap="round" />
    </svg>
    <span className="text-2xl font-black tracking-tighter text-black">App</span>
  </div>
);

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
      scrolled ? 'py-4' : 'py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl shadow-slate-200/50 rounded-[24px] px-6 h-16 transition-all duration-300 ${
          scrolled ? 'mx-0' : 'mx-2'
        }`}>
          <div className="flex items-center gap-3">
            <a href="#home" className="hover:opacity-80 transition-opacity flex items-center h-10">
              <Logo className="h-9" />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <NavLink href="#home" label="Home" />
            <NavLink href="#about" label="About" />
            <NavLink href="#services" label="What We Do" />
            <NavLink href="#impact" label="Impact" />
            <div className="w-px h-6 bg-slate-200 mx-4" />
            <a
              href="#contact"
              className="px-6 py-2.5 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-500/20 flex items-center gap-2 group"
            >
              Contact Us <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-24 left-4 right-4 bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-slate-100 p-6 flex flex-col space-y-4 animate-in fade-in zoom-in duration-300">
          <NavLink href="#home" label="Home" onClick={() => setIsOpen(false)} />
          <NavLink href="#about" label="About" onClick={() => setIsOpen(false)} />
          <NavLink href="#services" label="What We Do" onClick={() => setIsOpen(false)} />
          <NavLink href="#impact" label="Impact" onClick={() => setIsOpen(false)} />
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center py-4 bg-red-600 text-white rounded-2xl font-bold"
          >
            Contact Us
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
