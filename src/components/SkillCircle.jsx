// src/components/SkillCircle.jsx

import React from 'react';

const SkillCircle = ({ skillName, percentage, delay }) => {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
 
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div
      className="skill-card bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 shadow-lg shadow-red-500/10 transition-all duration-300 hover:border-red-500/50 hover:-translate-y-2 animate-fadeInUp"
      style={{ animationDelay: delay }}
    >
      <div className="relative w-40 h-40">
        <svg className="w-full h-full" viewBox="0 0 140 140">
          <defs>
            <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F87171" /> 
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>

          <circle
            className="text-white/10"
            strokeWidth="10"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="70"
            cy="70"
          />
          
          {/* Progress Circle */}
          <circle
            className="animate-fillProgress"
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeLinecap="round"
            stroke="url(#skillGradient)"
            fill="transparent"
            r={radius}
            cx="70"
            cy="70"
            transform="rotate(-90 70 70)"
            style={{ '--stroke-dashoffset-end': offset }} 
          />
          
          {/* Percentage Text */}
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dy=".3em"
            className="text-3xl font-black fill-current text-white"
          >
            {`${percentage}%`}
          </text>
        </svg>
      </div>
      <p className="mt-6 text-xl font-bold text-white tracking-wide">{skillName}</p>
    </div>
  );
};

export default SkillCircle;