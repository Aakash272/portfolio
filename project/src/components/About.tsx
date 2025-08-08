import React from 'react';

const About: React.FC = () => {
  const stats = [
    { number: '9.15', label: 'CGPA' },
    { number: '2+', label: 'Years Learning' },
    { number: '10+', label: 'Projects Built' }
  ];

  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <p className="text-orange-400 text-sm font-medium tracking-wide uppercase mb-4">— About Me</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Passionate about solving real-world problems through code.
              </h2>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              Motivated and adaptable engineering student with hands-on experience in full stack development, 
              cloud tech, and facial authentication systems. Passionate about solving real-world problems 
              through clean, secure, and scalable code.
            </p>

            <div className="grid grid-cols-3 gap-8 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-orange-400 mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-orange-400 to-orange-600 p-8 rounded-2xl text-center">
              <h3 className="text-white font-bold text-lg mb-2">Full Stack Development</h3>
              <p className="text-orange-100 text-sm">Building end-to-end solutions</p>
            </div>
            
            <div className="bg-slate-700 p-8 rounded-2xl text-center">
              <h3 className="text-white font-bold text-lg mb-2">Problem Solving</h3>
              <p className="text-gray-300 text-sm">DSA & competitive programming</p>
            </div>
            
            <div className="bg-slate-700 p-8 rounded-2xl text-center">
              <h3 className="text-white font-bold text-lg mb-2">Cloud Technology</h3>
              <p className="text-gray-300 text-sm">Firebase & modern deployment</p>
            </div>
            
            <div className="bg-slate-700 p-8 rounded-2xl text-center">
              <h3 className="text-white font-bold text-lg mb-2">UI/UX Design</h3>
              <p className="text-gray-300 text-sm">Creating intuitive experiences</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;