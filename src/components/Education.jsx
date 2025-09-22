import React, { useState, useEffect, useRef } from 'react';
import { BookOpen } from 'lucide-react';
import SectionHeader from './SectionHeader';

const TimelineItem = ({ year, title, institution, description, icon, alignment }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
      observer.disconnect();
    };
  }, []);

  const isLeftAligned = alignment === 'left';

  const contentBlock = (
    <div className={isLeftAligned ? 'text-right' : 'text-left'}>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-md font-medium text-gray-400 mb-2">{institution}</p>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  );

  const yearBlock = (
    <div className={isLeftAligned ? 'text-left' : 'text-right'}>
      <span className="text-4xl font-bold text-gray-600">{year}</span>
    </div>
  );

  return (
    <div
      ref={ref}
      className={`relative flex justify-center mb-12 transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* Desktop layout */}
      <div className="hidden md:flex items-center w-full relative z-10">
        {isLeftAligned ? (
          <>
            <div className="w-1/2 pr-8">{contentBlock}</div>
            <div className="w-1/2 pl-8">{yearBlock}</div>
          </>
        ) : (
          <>
            <div className="w-1/2 pr-8">{yearBlock}</div>
            <div className="w-1/2 pl-8">{contentBlock}</div>
          </>
        )}
      </div>

      {/* Center icon */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-0 items-center justify-center w-14 h-14 bg-gray-700 rounded-full ring-8 ring-black">
        {icon}
      </div>

      {/* Mobile layout */}
      <div className="md:hidden w-full p-4 bg-gray-800 rounded-lg border border-gray-700 shadow-sm">
        <time className="mb-1 text-2xl font-bold text-gray-600">{year}</time>
        <div className="text-left">{contentBlock}</div>
      </div>
    </div>
  );
};

export default function Education() {
  const educationData = [
    {
      year: '2022-2025',
      title: 'B.Tech in Computer Engineering',
      institution: 'Pimpri Chinchwad College of Engineering (PCCOE), Pune',
      description: 'CGPA: 8.23',
      icon: <BookOpen className="w-6 h-6 text-red-500" />,
    },
    {
      year: '2019-2022',
      title: 'Diploma in Computer Engineering',
      institution: 'Yashwantrao Bhonsale Polytechnic, Sindhudurg',
      description: 'Percentage: 91.26%',
      icon: <BookOpen className="w-6 h-6 text-red-500" />,
    },
    {
      year: '2017-2018',
      title: 'SSC',
      institution: 'Jawahar Navodaya Vidyalaya, Sindhudurg',
      description: 'Percentage: 72.40%',
      icon: <BookOpen className="w-6 h-6 text-red-500" />,
    },
  ];

  return (
    <section id="education" className="bg-black text-white py-20 font-sans">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionHeader subtitle="Education" title="MY QUALIFICATIONS" />
        <div className="relative mt-12">
          {/* Timeline bar */}
          <div className="hidden md:block absolute w-1 h-full bg-gray-700 left-1/2 transform -translate-x-1/2"></div>

          {educationData.map((item, index) => (
            <TimelineItem
              key={item.title}
              {...item}
              alignment={index % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
