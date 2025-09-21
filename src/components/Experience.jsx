import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, Code } from 'lucide-react';
import SectionHeader from './SectionHeader';

const TimelineItem = ({ year, title, company, description, icon, alignment }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    // ... intersection observer logic remains the same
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
      <p className="text-md font-medium text-gray-400 mb-2">{company}</p>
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
      {/* --- DESKTOP LAYOUT --- */}
      {/* This container is now positioned with z-10 to sit above the icon */}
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

      {/* The central icon marker is now positioned at z-0, behind the text */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-0 items-center justify-center w-14 h-14 bg-gray-700 rounded-full ring-8 ring-black">
        {icon}
      </div>

      {/* --- Mobile View --- */}
      <div className="md:hidden w-full p-4 bg-gray-800 rounded-lg border border-gray-700 shadow-sm">
        <time className="mb-1 text-2xl font-bold text-gray-600">{year}</time>
        <div className="text-left">{contentBlock}</div>
      </div>
    </div>
  );
};

// --- Main Component (no changes) ---
export default function ExperienceProjects() {
   const experienceData = [
    {
      year: '2025',
      title: 'Freelance Web Developer',
      company: 'Client: KRPS, Sawantwadi',
      description: 'Engineered and deployed two responsive, client-facing websites (Konkan Railway Pravasi Sanghatna & Akhand KR Pravasi Samiti) from the ground up using React, actively serving a community of over 10,000 passengers.',
      icon: <Briefcase className="w-6 h-6 text-red-500" />,
    },
    {
      year: '2024-2025',
      title: 'Blockchain-Based Certificate Verification',
      company: 'Sponsored by Spandan Technologies, Pune',
      description: 'Architected a secure, decentralized backend using Java Spring Boot to manage certificate lifecycles. Implemented REST APIs for seamless communication with a React frontend and integrated Web3j for robust interaction with Ethereum smart contracts.',
      icon: <Code className="w-6 h-6 text-red-500" />,
    },
    {
      year: '2024',
      title: 'Blood Bank Management System',
      company: 'Academic Project',
      description: 'Built a responsive web portal to manage donor registrations, blood stock, and hospital requests using PHP and MySQL. Implemented role-based access to streamline end-to-end operations for donors, hospitals, and admins.',
      icon: <Code className="w-6 h-6 text-red-500" />,
    },
  ];

  return (
    <section className="bg-black text-white py-20 font-sans">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionHeader subtitle="Experience" title="Work & Projects" />
        <div className="relative mt-12">
          <div className="hidden md:block absolute w-1 h-full bg-gray-700 left-1/2 transform -translate-x-1/2"></div>
          {experienceData.map((item, index) => (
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