
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Github } from 'lucide-react';

const LogoFooter: React.FC = () => (
  <div className="flex items-center gap-1 h-8">
    <span className="text-xl font-black tracking-tighter text-white">Next</span>
    <svg viewBox="0 0 100 100" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="10" fill="#E11D48" />
      <path d="M50 25C63.8071 25 75 36.1929 75 50C75 54.8961 73.5855 59.4623 71.1444 63.3031" stroke="#E11D48" strokeWidth="8" strokeLinecap="round" />
      <path d="M50 10C72.0914 10 90 27.9086 90 50C90 57.8337 87.7466 65.1415 83.8436 71.3031" stroke="#E11D48" strokeWidth="8" strokeLinecap="round" />
      <path d="M50 25C36.1929 25 25 36.1929 25 50C25 63.8071 36.1929 75 50 75" stroke="#E11D48" strokeWidth="8" strokeLinecap="round" />
      <path d="M50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90" stroke="#E11D48" strokeWidth="8" strokeLinecap="round" />
    </svg>
    <span className="text-xl font-black tracking-tighter text-white">App</span>
  </div>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <LogoFooter />
            <p className="text-slate-400 leading-relaxed">
              Your Partner in Digital Excellence. Building Africa's Digital Talent and delivering technology that works.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-red-600 hover:text-white transition-all"><Twitter size={20} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-red-600 hover:text-white transition-all"><Linkedin size={20} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-red-600 hover:text-white transition-all"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-red-600 hover:text-white transition-all"><Github size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="hover:text-red-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-red-500 transition-colors">What We Do</a></li>
              <li><a href="#impact" className="hover:text-red-500 transition-colors">Impact & Record</a></li>
              <li><a href="#contact" className="hover:text-red-500 transition-colors">Contact</a></li>
              <li><a href="#contact" className="hover:text-red-500 transition-colors">Partner With Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-red-500 transition-colors">Software Development</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Cybersecurity</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">AI & Innovation</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Tech Advisory</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="text-red-500 shrink-0" size={20} />
                <span>teamnextapp@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-red-500 shrink-0" size={20} />
                <span>08082858501</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-red-500 shrink-0" size={20} />
                <span>Nigeria (Serving Africa & Beyond)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} NextApp Solutions. All rights reserved. Designed for Africa, Built for Global Standards.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
