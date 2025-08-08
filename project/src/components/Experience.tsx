import React from 'react';
import { Calendar, MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-orange-400 text-sm font-medium tracking-wide uppercase mb-4">— Experience</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Professional Journey
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-900 rounded-2xl p-8 lg:p-12">
            <div className="border-l-4 border-orange-400 pl-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Java Full Stack Developer Intern</h3>
                  <p className="text-orange-400 font-semibold text-lg">AICTE Eduskills</p>
                </div>
                <div className="flex items-center space-x-4 text-gray-400 mt-2 lg:mt-0">
                  <div className="flex items-center space-x-1">
                    <Calendar size={16} />
                    <span>Apr 2025 - Jun 2025</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-gray-300 text-lg leading-relaxed">
                  Gained hands-on experience building full-stack applications using modern Java technologies 
                  and best practices in software development.
                </p>

                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-white font-semibold mb-3">Key Achievements:</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></span>
                        <span>Built full-stack applications using Java, Spring Boot, and Hibernate</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></span>
                        <span>Designed and implemented REST APIs with MySQL integration</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></span>
                        <span>Utilized Git, Postman, and Maven for development workflow</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-semibold mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'REST APIs', 'Git', 'Postman', 'Maven'].map((tech) => (
                        <span key={tech} className="px-3 py-1 bg-slate-700 text-gray-300 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-slate-700 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-4">Leadership & Responsibilities</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-orange-400 font-semibold mb-2">Class Placement Coordinator</h4>
                <p className="text-gray-300">RCOEM CSE Department • Organized training sessions for interviews and resume building</p>
              </div>
              <div>
                <h4 className="text-orange-400 font-semibold mb-2">College Sports Team Member</h4>
                <p className="text-gray-300">Kho-Kho Sports Team (2023–2025) • Demonstrated teamwork and competitive spirit</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;