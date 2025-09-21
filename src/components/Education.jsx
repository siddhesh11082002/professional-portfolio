import React, { useState, useEffect, useRef } from 'react';
import { BookOpen } from 'lucide-react';
import SectionHeader from './SectionHeader';

const EducationCard = ({ year, title, institution, description, icon, animationDelay }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  // This effect sets up the Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // When the element is in view, set isVisible to true
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Stop observing once it's visible
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the item is visible
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      // Base classes for opacity, transition, and hover effects
      className={`
        bg-gray-900 border border-gray-700 rounded-lg p-6 w-full sm:w-2/3 md:w-1/2 lg:max-w-md flex-shrink-0 
        opacity-0 transition-all duration-500
        hover:scale-105 hover:border-red-500
        ${isVisible ? 'animate-scaleIn opacity-100' : ''}
      `}
      style={{ animationDelay }}
    >
      <div className="flex items-start mb-4">
        <div className="p-3 bg-gray-800 rounded-full mr-4 mt-1">
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-2xl font-bold text-gray-400">{year}</p>
          <h3 className="text-xl font-bold text-white">{title}</h3>
        </div>
      </div>
      <div className="pl-16">
        <p className="text-md font-medium text-gray-400 mb-2">{institution}</p>
        <p className="text-sm text-red-500 font-semibold leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

// The main Education component remains largely the same
export default function Education() {
  const educationData = [
    {
      year: '2025',
      title: 'B.Tech in Computer Engineering',
      institution: 'Pimpri Chinchwad College of Engineering (PCCOE), Pune',
      description: 'CGPA: 8.23',
      icon: <BookOpen className="w-6 h-6 text-red-500" />,
    },
    {
      year: '2022',
      title: 'Diploma in Computer Engineering',
      institution: 'Yashwantrao Bhonsale Polytechnic, Sindhudurg',
      description: 'Percentage: 91.26%',
      icon: <BookOpen className="w-6 h-6 text-red-500" />,
    },
  ];

  return (
    <section id="education" className="bg-black text-white py-20 font-sans overflow-hidden">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionHeader subtitle="Education" title="MY QUALIFICATIONS" />
        
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-8">
          {educationData.map((item, index) => (
            <EducationCard
              key={index}
              {...item}
              animationDelay={`${index * 0.5}s`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}