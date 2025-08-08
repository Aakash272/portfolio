import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-white space-y-6">
          <div className="space-y-2">
            <p className="text-orange-400 text-sm font-medium tracking-wide uppercase">— Introduction</p>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Aakash Singh.
            </h1>
            <div className="w-16 h-1 bg-orange-400"></div>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-xl lg:text-2xl text-gray-300 font-light">
              Aspiring Full Stack Developer & Problem Solver
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              "Turning code into real-world impact."
            </p>
            <div className="flex items-center text-gray-400 space-x-2">
              <MapPin size={16} />
              <span>India</span>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center space-x-2 bg-orange-400 hover:bg-orange-500 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:translate-x-1"
            >
              <span>Let's Connect</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="w-80 h-80 lg:w-96 lg:h-96 mx-auto relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-400 to-orange-600 rounded-2xl rotate-6 opacity-20"></div>
            <div className="absolute inset-0 bg-gradient-to-bl from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center">
              <div className="text-center text-white space-y-4">
                <div className="w-24 h-24 bg-orange-400 rounded-full mx-auto flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">AS</span>
                </div>
                <div>
                  <p className="text-sm text-gray-400">B.Tech Computer Science</p>
                  <p className="font-semibold">RCOEM, Nagpur</p>
                  <p className="text-sm text-orange-400">CGPA: 9.15</p>
                  <p className="text-xs text-gray-500">2023-2027</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;