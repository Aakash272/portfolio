import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <div className="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center mx-auto">
            <span className="text-white font-bold text-lg">AS</span>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">
              Thanks for scrolling, that's all folks.
            </h3>
            <p className="text-gray-400 max-w-md mx-auto">
              Let's build something amazing together. Feel free to reach out for collaborations or just to say hello!
            </p>
          </div>

          <div className="flex justify-center space-x-6">
            <a 
              href="https://github.com/Aakash272" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 bg-slate-800 hover:bg-orange-400 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://linkedin.com/in/aakash-singh-9610b7322/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 bg-slate-800 hover:bg-orange-400 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="mailto:aakashvsingh8@gmail.com"
              className="w-12 h-12 bg-slate-800 hover:bg-orange-400 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
            >
              <Mail size={20} />
            </a>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <p className="text-gray-500 text-sm">
              © {currentYear} Aakash Singh. Crafted with passion and code.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;