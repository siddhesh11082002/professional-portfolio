import React from 'react';
import SkillCircle from './SkillCircle'; // Import the new component

// List of your key skills with suggested percentages
const skillsList = [
  { name: 'Java', percentage: 90 },
  { name: 'Spring Boot', percentage: 85 },
  { name: 'React.js', percentage: 85 },
  { name: 'SQL', percentage: 80 },
];

const Skills = () => {
  return (
    <section id="strength" className="bg-black text-white py-20 sm:py-32">
      <div className="container mx-auto px-6 text-center">
        
        {/* Section Title */}
        <h2 className="text-4xl font-bold mb-4">My Core Strengths</h2>
        <div className="bg-red-500 h-1 w-20 mx-auto mb-12"></div>
        
        {/* Skills Grid */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {skillsList.map((skill) => (
            <SkillCircle 
              key={skill.name} 
              skillName={skill.name} 
              percentage={skill.percentage} 
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;