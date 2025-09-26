import React, { useState, useEffect } from 'react';

interface Skill {
  name: string;
  percentage: number;
  color: string;
}

const skillsData: Skill[] = [
  { name: 'Blender & 3D Animation', percentage: 90, color: 'bg-orange-500' },
  { name: 'Unreal Engine 5', percentage: 90, color: 'bg-gray-500' },
  { name: 'Unity', percentage: 70, color: 'bg-cyan-500' },
  { name: 'JavaScript/TypeScript', percentage: 60, color: 'bg-yellow-500' },
  { name: 'React & Next.js', percentage: 80, color: 'bg-blue-500' },
  { name: '3D Modeling & Three.js', percentage: 85, color: 'bg-purple-500' },
  { name: 'WebGL & Shaders', percentage: 40, color: 'bg-green-500' },
  { name: 'Node.js & Backend', percentage: 75, color: 'bg-emerald-500' },
  { name: 'UI/UX Design', percentage: 82, color: 'bg-pink-500' },
  { name: 'Database Design', percentage: 68, color: 'bg-indigo-500' },
];

const SkillBar: React.FC<{ skill: Skill; index: number }> = ({ skill, index }) => {
  const [width, setWidth] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(skill.percentage);
    }, 200 + index * 100);
    
    return () => clearTimeout(timer);
  }, [skill.percentage, index]);
  
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-3">
        <span className="text-lg font-semibold text-gray-800">{skill.name}</span>
        <span className="text-lg font-bold text-gray-600">{skill.percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
        <div 
          className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out relative overflow-hidden`}
          style={{ width: `${width}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Technical Skills
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A comprehensive overview of my technical proficiency across various 
              technologies and creative disciplines.
            </p>
          </div>
          
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center md:text-left">
                  Frontend & 3D
                </h3>
                {skillsData.slice(0, 4).map((skill, index) => (
                  <SkillBar key={skill.name} skill={skill} index={index} />
                ))}
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center md:text-left">
                  Backend & Design
                </h3>
                {skillsData.slice(4).map((skill, index) => (
                  <SkillBar key={skill.name} skill={skill} index={index + 4} />
                ))}
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Technologies I work with:</h4>
              <div className="flex flex-wrap gap-3">
                {['Unreal Engine 5', 'Blender', 'Unity','React', 'Three.js', 'WebGL', 'TypeScript', 'Node.js', 'Figma', 'Tailwind CSS', 'MongoDB', 'PostgreSQL', 'Docker'].map((tech) => (
                  <span key={tech} className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;