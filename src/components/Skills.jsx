import React, { useState } from 'react';

const SectionHeader = ({ subtitle, title }) => (
  <div className="text-center">
    <p className="text-red-400 text-sm font-semibold tracking-widest uppercase mb-2">{subtitle}</p>
    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
      {title}
    </h2>
  </div>
);

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  // Skills with logos and bg colors (from file one)
  const skillCategories = {
    languages: {
      title: 'Languages',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'Java', logo: '☕', bgColor: 'bg-orange-600' },
        { name: 'SQL', logo: '🗄️', bgColor: 'bg-blue-600' },
        { name: 'JavaScript', logo: '🟨', bgColor: 'bg-yellow-500' },
        { name: 'HTML/CSS', logo: '🌐', bgColor: 'bg-orange-500' },
        { name: 'Shell Script', logo: '⚡', bgColor: 'bg-gray-700' }
      ]
    },
    frameworks: {
      title: 'Frameworks & Libraries',
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Spring Boot', logo: '🍃', bgColor: 'bg-green-600' },
        { name: 'Spring Security', logo: '🔒', bgColor: 'bg-green-700' },
        { name: 'PHP', logo: '🐘', bgColor: 'bg-purple-600' },
        { name: 'React.js', logo: '⚛️', bgColor: 'bg-blue-500' },
        { name: 'Bootstrap', logo: '🅱️', bgColor: 'bg-purple-700' }
      ]
    },
    tools: {
      title: 'Tools & Platforms',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Git', logo: '📝', bgColor: 'bg-orange-600' },
        { name: 'GitHub', logo: '🐙', bgColor: 'bg-gray-800' },
        { name: 'Postman', logo: '📮', bgColor: 'bg-orange-500' },
        { name: 'Netlify', logo: '🌐', bgColor: 'bg-teal-500' },
        { name: 'MySQL', logo: '🐬', bgColor: 'bg-blue-600' },
        { name: 'PostgreSQL', logo: '🐘', bgColor: 'bg-blue-700' }
      ]
    }
  };

  const allSkills = Object.values(skillCategories).flatMap(category => category.skills);
  const duplicatedSkills = [...allSkills, ...allSkills, ...allSkills];

  return (
    <section id="skills" className="relative bg-black text-white py-20 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 relative z-10">
        <SectionHeader subtitle="MY SKILLS" title="TECHNICAL EXPERTISE" />

        {/* Horizontally scrolling part from File One */}
        <div className="mt-16 relative w-full">
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/90 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black/90 to-transparent z-10 pointer-events-none"></div>

          {/* First marquee row */}
          <div className="w-full overflow-hidden py-6">
            <div className="flex animate-marquee" style={{ width: 'max-content' }}>
              {duplicatedSkills.map((skill, index) => (
                <div
                  key={`row1-${index}`}
                  className="flex-shrink-0 mx-3 flex items-center space-x-3 px-5 py-4 bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl border border-gray-600 hover:border-red-400 hover:shadow-lg hover:shadow-red-400/20 transition-all duration-300 transform hover:scale-105 cursor-pointer relative overflow-hidden group min-w-fit"
                  onMouseEnter={() => setHoveredSkill(`${skill.name}-${index}`)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>

                  <div className={`relative z-10 w-9 h-9 ${skill.bgColor} rounded-full flex items-center justify-center text-base font-bold transform group-hover:rotate-12 transition-transform duration-300 flex-shrink-0`}>
                    {skill.logo}
                  </div>

                  <span className="relative z-10 text-base font-medium text-nowrap">{skill.name}</span>

                  {hoveredSkill === `${skill.name}-${index}` && (
                    <div className="absolute inset-0 border border-red-400 rounded-xl animate-ping"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Second marquee row (reverse direction) */}
          <div className="w-full overflow-hidden py-6">
            <div className="flex animate-marquee-reverse" style={{ width: 'max-content' }}>
              {[...duplicatedSkills].reverse().map((skill, index) => (
                <div
                  key={`row2-${index}`}
                  className="flex-shrink-0 mx-3 flex items-center space-x-3 px-5 py-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-600 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-400/20 transition-all duration-300 transform hover:scale-105 cursor-pointer relative overflow-hidden group min-w-fit"
                  onMouseEnter={() => setHoveredSkill(`${skill.name}-reverse-${index}`)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>

                  <div className={`relative z-10 w-9 h-9 ${skill.bgColor} rounded-full flex items-center justify-center text-base font-bold transform group-hover:-rotate-12 transition-transform duration-300 flex-shrink-0`}>
                    {skill.logo}
                  </div>

                  <span className="relative z-10 text-base font-medium text-nowrap">{skill.name}</span>

                  {hoveredSkill === `${skill.name}-reverse-${index}` && (
                    <div className="absolute inset-0 border border-blue-400 rounded-xl animate-ping"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skill Categories & Stats from File Two */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skillCategories).map(([key, category], categoryIndex) => (
            <div
              key={key}
              className="group relative bg-gray-900/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-gray-600 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl"
              style={{ animationDelay: `${categoryIndex * 200}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`}></div>

              <div className="relative z-10">
                <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, index) => (
                    <div
                      key={skill.name}
                      className="group/skill relative px-4 py-2 bg-gray-800/80 backdrop-blur-sm rounded-full border border-gray-700 hover:border-gray-500 transition-all duration-300 cursor-pointer transform hover:scale-110"
                      style={{ animationDelay: `${(categoryIndex * 100) + (index * 50)}ms` }}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover/skill:opacity-10 transition-opacity duration-300 rounded-full`}></div>

                      <span className="relative z-10 text-sm font-medium text-gray-300 group-hover/skill:text-white transition-colors duration-300">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${category.color} opacity-10 rounded-bl-full`}></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center space-x-8 bg-gray-900/50 backdrop-blur-sm rounded-full px-8 py-4 border border-gray-700">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{allSkills.length}+</div>
              <div className="text-sm text-gray-400">Technologies</div>
            </div>
            <div className="w-px h-8 bg-gray-600"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">3</div>
              <div className="text-sm text-gray-400">Categories</div>
            </div>
            <div className="w-px h-8 bg-gray-600"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">∞</div>
              <div className="text-sm text-gray-400">Learning</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 30s linear infinite;
        }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </section>
  );
};

export default Skills;
