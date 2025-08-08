import React from 'react';
import { Code, Database, Globe, Palette, Cloud, GitBranch } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code,
      skills: ['C', 'Python', 'Java', 'HTML', 'CSS', 'JavaScript'],
      color: 'from-purple-500 to-purple-700'
    },
    {
      title: 'Frameworks',
      icon: Globe,
      skills: ['ReactJS', 'NextJS', 'Tailwind CSS', 'Bootstrap'],
      color: 'from-blue-500 to-blue-700'
    },
    {
      title: 'Database & Cloud',
      icon: Database,
      skills: ['Firebase', 'MongoDB', 'MySQL'],
      color: 'from-green-500 to-green-700'
    },
    {
      title: 'Tools & Others',
      icon: GitBranch,
      skills: ['Git', 'VSCode', 'Postman', 'Maven'],
      color: 'from-orange-500 to-orange-700'
    }
  ];

  const interests = [
    { name: 'Web Development', icon: Globe },
    { name: 'Cloud Technology', icon: Cloud },
    { name: 'UI/UX Design', icon: Palette },
    { name: 'Data Structures', icon: Code },
    { name: 'Open Source', icon: GitBranch }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-orange-400 text-sm font-medium tracking-wide uppercase mb-4">— Skills & Interests</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Technical Expertise
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Constantly learning and adapting to new technologies to build better solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-6`}>
                <category.icon size={28} className="text-white" />
              </div>
              
              <h3 className="text-white font-bold text-lg mb-4">{category.title}</h3>
              
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center justify-between py-2 px-3 bg-slate-700 rounded-lg"
                  >
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-800 rounded-2xl p-8 lg:p-12">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Areas of Interest</h3>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {interests.map((interest, index) => (
              <div
                key={index}
                className="text-center group cursor-pointer"
              >
                <div className="w-16 h-16 bg-slate-700 group-hover:bg-orange-400 rounded-full flex items-center justify-center mx-auto mb-3 transition-all duration-300">
                  <interest.icon size={24} className="text-gray-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <p className="text-gray-300 group-hover:text-white transition-colors duration-300 text-sm">
                  {interest.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;