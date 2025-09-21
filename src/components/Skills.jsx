import React from 'react';
import useCountUp from '../hooks/useCountUp';
import useInView from '../hooks/useInView';

// --- Helper Component for Skill Logos ---
const SkillLogo = ({ name }) => {
  const logos = {
    // New, more detailed SVG for the Java logo
   Java: (
      // Corrected and centered Java Coffee Cup SVG
      <g transform="translate(2, 2)">
        <path fill="#F89820" d="M20.4,9.2c-0.4-1.2-1.3-2-2.5-2.2c-0.8-0.1-1.6,0-2.3,0.4c-0.8,0.4-1.4,1.1-1.7,2c-0.5,1.4,0,3,1.1,4 c1.3,1.2,3.3,1.3,4.8,0.4c0.1,0,0.2-0.1,0.2-0.2c-0.5,0.8-1.4,1.3-2.4,1.3c-1.2,0-2.2-0.7-2.6-1.8c-0.6-1.5,0.1-3.3,1.5-4.2 C17.8,8.4,19.5,8.3,20.4,9.2z" />
        <path fill="#5382A1" d="M10.2,13.1c-1.2,0-2.4-0.2-3.5-0.6c-0.6-0.2-1-0.8-0.8-1.4c0.2-0.6,0.8-1,1.4-0.8c2.7,1,5.8,0.9,8.4-0.2 c0.6-0.2,1.2,0.1,1.4,0.8c0.2,0.6-0.1,1.2-0.8,1.4C14.6,13,12.4,13.1,10.2,13.1z" />
        <path fill="#5382A1" d="M9.4,16.5c-1.2,0-2.4-0.2-3.5-0.6c-0.6-0.2-1-0.8-0.8-1.4c0.2-0.6,0.8-1,1.4-0.8c2.7,1,5.8,0.9,8.4-0.2 c0.6-0.2,1.2,0.1,1.4,0.8c0.2,0.6-0.1,1.2-0.8,1.4C13.8,16.3,11.6,16.5,9.4,16.5z" />
        <path fill="#5382A1" d="M9.3,19.9c-1.2,0-2.4-0.2-3.5-0.6c-0.6-0.2-1-0.8-0.8-1.4c0.2-0.6,0.8-1,1.4-0.8c2.7,1,5.8,0.9,8.4-0.2 c0.6-0.2,1.2,0.1,1.4,0.8c0.2,0.6-0.1,1.2-0.8,1.4C13.7,19.7,11.5,19.9,9.3,19.9z" />
        <path fill="#5382A1" d="M21.9,13.9c0.1-0.5-0.2-1-0.7-1.1c-0.5-0.1-1,0.2-1.1,0.7c-0.4,1.9-2.1,3.3-4.1,3.3c-1.2,0-2.3-0.5-3.1-1.4 c-0.4-0.4-1-0.4-1.4,0c-0.4,0.4-0.4,1,0,1.4c1.1,1.2,2.7,1.9,4.5,1.9C19.4,18.7,21.4,16.6,21.9,13.9z" />
      </g>
    ),
    // New, more detailed SVG for the Spring Boot logo
    'Spring Boot': (
      <path fill="#6DB33F" d="M21.3,9.4C20.6,5,16.9,2,12.4,2c-2.4,0-4.6,1-6.2,2.6C4.6,6.2,3.6,8.4,3.6,10.8c0,1.2,0.2,2.3,0.6,3.4 c-1.5,0.9-2.4,2.5-2.4,4.3c0,2.8,2.2,5,5,5h1.1c-0.1-0.5-0.1-1-0.1-1.5c0-4.4,3.6-8,8-8s8,3.6,8,8c0,0.5,0,1-0.1,1.5h1.1 c2.8,0,5-2.2,5-5C23.8,11.9,22.8,10.3,21.3,9.4z M12,12.3c-3.3,0-6,2.7-6,6s2.7,6,6,6s6-2.7,6-6S15.3,12.3,12,12.3z" />
    ),
    // New, more detailed SVG for the React.js logo
    'React.js': (
      <g>
        <circle cx="12" cy="12" r="2" fill="#61DAFB"/>
        <ellipse cx="12" cy="12" rx="11" ry="4.2" stroke="#61DAFB" strokeWidth="1" fill="none" transform="rotate(90 12 12)"/>
        <ellipse cx="12" cy="12" rx="11" ry="4.2" stroke="#61DAFB" strokeWidth="1" fill="none" transform="rotate(30 12 12)"/>
        <ellipse cx="12" cy="12" rx="11" ry="4.2" stroke="#61DAFB" strokeWidth="1" fill="none" transform="rotate(-30 12 12)"/>
      </g>
    ),
    // New, more detailed SVG for the SQL logo
    SQL: (
      <g>
        <path fill="#F29111" d="M5,10V7c0-1.1,1.8-2,4-2s4,0.9,4,2v3c0,1.1-1.8,2-4,2S5,11.1,5,10z"/>
        <path fill="#5594F1" d="M13,12H5c-2.2,0-4,0.9-4,2v3c0,1.1,1.8,2,4,2h8c2.2,0,4-0.9,4-2v-3C17,12.9,15.2,12,13,12z"/>
        <path fill="#00B9D4" d="M13,5H5C2.8,5,1,5.9,1,7v3c0,1.1,1.8,2,4,2h8c2.2,0,4-0.9,4-2V7C17,5.9,15.2,5,13,5z"/>
        <path fill="#E4E7EB" d="M23,12h-4v7h4c0-1.1-1.8-2-4-2s4-0.9,4-2V12z M19,5v5h4V7c0-1.1-1.8-2-4-2S19,5.9,19,7V5z"/>
      </g>
    ),
  };
  // The transform is updated to scale the logo up and center it.
  return <g transform="scale(4.5) translate(9, 9)">{logos[name]}</g>;
};

// --- Helper Component for the Circle Graphic ---
const SkillCircle = ({ skillName, percentage, logoName, delay, startAnimation }) => {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const animatedPercentage = useCountUp(percentage, 1500, startAnimation);

  return (
    <div
      className="flex flex-col items-center p-4 bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-lg transition-all duration-300 hover:border-red-500/70 hover:shadow-red-500/20 hover:-translate-y-2 group"
      style={{ animation: startAnimation ? `fadeInUp 0.5s ${delay}s both` : 'none' }}
    >
      <div className="relative w-44 h-44">
        <svg className="w-full h-full" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          {/* The logo is now a background watermark */}
          <g className="text-white opacity-10 transition-opacity duration-300 group-hover:opacity-20">
            <SkillLogo name={logoName} />
          </g>
          <circle className="text-gray-800" strokeWidth="10" stroke="currentColor" fill="transparent" r={radius} cx="100" cy="100" />
          <circle
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeLinecap="round"
            stroke="url(#redGradient)"
            fill="transparent"
            r={radius}
            cx="100"
            cy="100"
            transform="rotate(-90 100 100)"
            style={{
              strokeDashoffset: startAnimation ? offset : circumference,
              transition: 'stroke-dashoffset 1.5s ease-out',
            }}
          />
          <text x="50%" y="50%" textAnchor="middle" dy=".3em" className="text-4xl font-bold fill-current text-white">
            {`${animatedPercentage}%`}
          </text>
        </svg>
      </div>
      <p className="mt-4 text-xl font-semibold text-white">{skillName}</p>
    </div>
  );
};

// --- Main Skills Component ---
const Skills = () => {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const skillsList = [
    { name: 'Java', percentage: 90, logo: 'Java' },
    { name: 'Spring Boot', percentage: 85, logo: 'Spring Boot' },
    { name: 'React.js', percentage: 85, logo: 'React.js' },
    { name: 'SQL', percentage: 80, logo: 'SQL' },
  ];

  return (
    <section id="strength" className="bg-black text-white py-20 sm:py-32 overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <div style={{ opacity: isInView ? 1 : 0, transition: 'opacity 0.5s' }}>
          <p className="text-red-500 font-semibold tracking-widest">MY SKILLS</p>
          <h2 className="text-4xl font-bold mt-2 mb-12">EXPERT IN</h2>
        </div>
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {skillsList.map((skill, index) => (
            <SkillCircle
              key={skill.name}
              skillName={skill.name}
              percentage={skill.percentage}
              logoName={skill.logo}
              delay={index * 0.15}
              startAnimation={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;