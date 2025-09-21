import React from 'react';
import { Briefcase, Code } from 'lucide-react';


const TimelineItem = ({ year, title, company, description, icon, alignment }) => {
  const isLeftAligned = alignment === 'left';

  const contentBlock = (
    <div className={`w-full md:w-1/2 ${isLeftAligned ? 'md:text-right' : 'md:text-left'}`}>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-md font-medium text-gray-400 mb-2">{company}</p>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  );

  // Year block, styled to stand out as in the prototype
  const yearBlock = (
    <div className={`w-full md:w-1/2 ${isLeftAligned ? 'md:text-left' : 'md:text-right'}`}>
      <span className="text-4xl font-bold text-gray-600">{year}</span>
    </div>
  );

  return (
    <div className="mb-12 flex flex-col md:flex-row items-center w-full">
      {/* On desktop, show year and content on opposite sides */}
      {isLeftAligned ? (
        <>
          <div className="hidden md:flex w-1/2 justify-end pr-8">{contentBlock}</div>
          <div className="hidden md:flex w-1/2 justify-start pl-8">{yearBlock}</div>
        </>
      ) : (
        <>
          <div className="hidden md:flex w-1/2 justify-end pr-8">{yearBlock}</div>
          <div className="hidden md:flex w-1/2 justify-start pl-8">{contentBlock}</div>
        </>
      )}

      {/* The central icon marker */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 flex items-center justify-center w-14 h-14 bg-gray-700 rounded-full ring-8 ring-black shrink-0">
        {icon}
      </div>

      {/* Mobile view: A single column layout */}
      <div className="md:hidden w-full p-4 bg-gray-800 rounded-lg border border-gray-700 shadow-sm">
        <time className="mb-1 text-2xl font-bold text-gray-600">{year}</time>
        {contentBlock}
      </div>
    </div>
  );
};


// The main component for displaying Experience and Projects
export default function ExperienceProjects() {
  // Data extracted directly from your resume
  const experienceData = [
    {
      year: '2025',
      title: 'Freelance Web Developer',
      company: 'Client : KRPS , sawantwadi.',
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
    <section className="bg-black text-white p-4 sm:p-8 font-sans">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
            <h2 className="text-sm uppercase font-bold text-red-500 tracking-widest">Experience</h2>
            <h1 className="text-5xl font-bold mt-2">Work & Projects</h1>
        </div>
        
        <div className="relative">
           {/* The vertical timeline bar */}
           <div className="hidden md:block absolute w-1 h-full bg-gray-700 left-1/2 transform -translate-x-1/2"></div>
           {experienceData.map((item, index) => (
            <TimelineItem key={index} {...item} alignment={index % 2 === 0 ? 'left' : 'right'} />
          ))}
        </div>
      </div>
    </section>
  );
}

