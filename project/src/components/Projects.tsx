import React from 'react';
import { ArrowRight, Shield, BookOpen } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Facial Authentication System',
      subtitle: 'Government Project',
      description: 'Chrome extension-based facial login system with live detection for high security applications.',
      technologies: ['Python', 'ReactJS', 'Bootstrap', 'Computer Vision'],
      icon: Shield,
      color: 'from-blue-500 to-blue-700'
    },
    {
      title: 'E-Book Learning Platform',
      subtitle: 'Educational Platform',
      description: 'Firebase-authenticated learning platform with cloud-based storage and interactive features.',
      technologies: ['ReactJS', 'Firebase', 'Bootstrap', 'Cloud Storage'],
      icon: BookOpen,
      color: 'from-green-500 to-green-700'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-orange-400 text-sm font-medium tracking-wide uppercase mb-4">— Portfolio</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            All Creative Works,<br />Selected projects.
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Showcasing innovative solutions built with modern technologies, 
            focusing on real-world impact and user experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-slate-800 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} p-8 flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <project.icon size={64} className="text-white/80 relative z-10" />
                <div className="absolute top-4 right-4 text-white/60 text-sm">
                  {project.subtitle}
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-slate-700 text-gray-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center text-orange-400 group-hover:text-orange-300 transition-colors duration-200">
                  <span className="font-medium mr-2">View Project</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;