import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, Code, Calendar, Building, ChevronRight, ExternalLink, Github, Globe, Play, FileText, Database } from 'lucide-react';

// Mock SectionHeader component
const SectionHeader = ({ subtitle, title }) => (
  <div className="text-center mb-16">
    <p className="text-red-500 text-sm font-semibold tracking-widest uppercase mb-2">{subtitle}</p>
    <h2 className="text-4xl md:text-5xl font-bold text-white">{title}</h2>
    <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-pink-500 mx-auto mt-4 rounded-full"></div>
  </div>
);

const ExperienceCard = ({ year, title, company, description, icon, animationDelay, index, isProject, links }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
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

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`
        group relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900
        border border-gray-700/50 rounded-2xl p-8 w-full
        flex-shrink-0 opacity-0 transition-all duration-700 ease-out
        hover:scale-[1.02] hover:shadow-2xl hover:shadow-red-500/20
        hover:border-red-500/50 hover:bg-gradient-to-br hover:from-gray-800 hover:via-gray-700 hover:to-gray-800
        ${isVisible ? 'animate-fadeInUp opacity-100' : ''}
        ${index % 2 === 0 ? 'md:translate-y-0' : 'md:translate-y-8'}
        backdrop-blur-sm overflow-hidden
      `}
      style={{ 
        animationDelay,
        background: 'linear-gradient(135deg, rgba(17,24,39,0.95) 0%, rgba(31,41,55,0.95) 50%, rgba(17,24,39,0.95) 100%)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-transparent to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Header section with icon and year */}
      <div className="relative flex items-start mb-6">
        <div className={`
          p-4 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl mr-6 mt-1
          transition-all duration-500 group-hover:shadow-lg group-hover:shadow-red-500/30
          group-hover:bg-gradient-to-br group-hover:from-red-500/10 group-hover:to-pink-500/10
          border border-gray-700/50 group-hover:border-red-500/30
        `}>
          <div className="transform transition-transform duration-500 group-hover:scale-110">
            {icon}
          </div>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-red-500" />
            <p className="text-lg font-bold text-red-500 tracking-wide">{year}</p>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-red-50 transition-colors duration-300">
            {title}
          </h3>
        </div>
      </div>

      {/* Company section */}
      <div className="relative pl-20 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <Building className="w-4 h-4 text-gray-400 group-hover:text-red-400 transition-colors duration-300" />
          <p className="text-lg font-semibold text-gray-300 group-hover:text-red-300 transition-colors duration-300">
            {company}
          </p>
        </div>
        
        {/* Description with better typography */}
        <p className="text-gray-400 leading-relaxed text-base group-hover:text-gray-300 transition-colors duration-300">
          {description}
        </p>
      </div>

      {/* Interactive footer with links */}
      <div className="relative pl-20 pt-4 border-t border-gray-700/50 group-hover:border-red-500/30 transition-colors duration-300">
        {links && links.length > 0 ? (
          <div className={`
            opacity-0 group-hover:opacity-100 
            transition-all duration-500 transform translate-y-2 group-hover:translate-y-0
          `}>
            <div className="flex flex-wrap gap-3">
              {links.map((link, linkIndex) => (
                <a
                  key={linkIndex}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 hover:bg-red-500/20 
                           rounded-lg border border-gray-700/50 hover:border-red-500/50
                           text-sm text-gray-300 hover:text-red-400 
                           transition-all duration-300 transform hover:scale-105
                           backdrop-blur-sm group/link"
                  onClick={(e) => e.stopPropagation()}
                >
                  {link.icon}
                  <span className="font-medium">{link.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className={`
            flex items-center justify-between opacity-0 group-hover:opacity-100 
            transition-all duration-500 transform translate-y-2 group-hover:translate-y-0
          `}>
            <span className="text-sm text-red-400 font-medium">
              {isProject ? 'Project Details' : 'Learn More'}
            </span>
            <div className="flex items-center gap-1">
              <ChevronRight className="w-4 h-4 text-red-400 transform transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        )}
      </div>

      {/* Subtle corner decoration */}
      <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
};

export default function ExperienceProjects() {
  const experienceData = [
    {
      year: '2025-Present',
      title: 'Freelance Web Developer',
      company: 'Client: KRPS, Sawantwadi',
      description: 'Engineered and deployed two responsive, client-facing websites (Konkan Railway Pravasi Sanghatna & Akhand KR Pravasi Samiti) from the ground up using React, actively serving a community of over 10,000 passengers.',
      icon: <Briefcase className="w-7 h-7 text-red-500" />,
      isProject: false,
      links: [
        {
          label: 'KRPS Website',
          url: 'https://your-krps-website.com',
          icon: <Globe className="w-4 h-4" />
        },
        {
          label: 'Akhand KR Website',
          url: 'https://your-akhand-website.com',
          icon: <Globe className="w-4 h-4" />
        }
      ]
    },
    {
      year: '2024-2025',
      title: 'Blockchain-Based Certificate Verification',
      company: 'Sponsored by Spandan Technologies, Pune',
      description: 'Architected a secure, decentralized backend using Java Spring Boot to manage certificate lifecycles. Integrated Web3j for Ethereum interaction and developed REST APIs for seamless communication with React frontend.',
      icon: <Code className="w-7 h-7 text-red-500" />,
      isProject: true,
      links: [
        {
          label: 'Source Code',
          url: 'https://github.com/yourusername/blockchain-certificate',
          icon: <Github className="w-4 h-4" />
        },
        {
          label: 'Live Demo',
          url: 'https://your-demo-link.com',
          icon: <Play className="w-4 h-4" />
        },
        {
          label: 'Documentation',
          url: 'https://your-docs-link.com',
          icon: <FileText className="w-4 h-4" />
        }
      ]
    },
    {
      year: '2023-2024',
      title: 'Blood Bank Management System',
      company: 'Academic Project',
      description: 'Built a responsive web portal to manage donor registrations, blood stock, and hospital requests using PHP and MySQL with role-based access control.',
      icon: <Code className="w-7 h-7 text-red-500" />,
      isProject: true,
      links: [
        {
          label: 'GitHub',
          url: 'https://github.com/yourusername/blood-bank-system',
          icon: <Github className="w-4 h-4" />
        },
        {
          label: 'Database Schema',
          url: 'https://your-schema-link.com',
          icon: <Database className="w-4 h-4" />
        }
      ]
    },
  ];

  return (
    <section id="experience" className="relative bg-black text-white py-24 font-sans overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/20 to-black"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="relative container mx-auto max-w-7xl px-6">
        <SectionHeader subtitle="Experience & Projects" title="Work & Innovation" />

        {/* Enhanced grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
          {experienceData.map((item, index) => (
            <ExperienceCard
              key={index}
              {...item}
              index={index}
              animationDelay={`${index * 0.2}s`}
            />
          ))}
        </div>

        {/* Bottom decorative element */}
        <div className="flex justify-center mt-16">
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent rounded-full"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
}

{
/*
 // LinkedIn project post
{
  label: 'LinkedIn Post',
  url: 'https://linkedin.com/posts/your-post',
  icon: <Linkedin className="w-4 h-4" />
}

// YouTube demo video
{
  label: 'Demo Video',
  url: 'https://youtube.com/watch?v=your-video',
  icon: <Youtube className="w-4 h-4" />
}

// Portfolio case study
{
  label: 'Case Study',
  url: '/portfolio/project-name',
  icon: <BookOpen className="w-4 h-4" />
}
 */

 }