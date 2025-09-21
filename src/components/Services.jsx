import React from 'react';
import { 
  Code, 
  FileText, 
  Camera, 
  Globe, 
  Palette, 
  BookOpen, 
  Presentation, 
  Linkedin, 
  Users 
} from 'lucide-react';

// The main component for the Services section
export default function Services() {
  // Data for the services you offer
  const servicesList = [
    {
      icon: <Code className="w-6 h-6 text-red-500" />,
      title: 'Academic & Final Year AI Projects',
    },
    {
      icon: <FileText className="w-6 h-6 text-red-500" />,
      title: 'Technical Resume & CV Design',
    },
    {
      icon: <Camera className="w-6 h-6 text-red-500" />,
      title: 'Photo/Video Editing',
    },
    {
      icon: <Globe className="w-6 h-6 text-red-500" />,
      title: 'Website Development',
    },
    {
      icon: <Palette className="w-6 h-6 text-red-500" />,
      title: 'Brand Identity & Logo Design',
    },
    {
      icon: <BookOpen className="w-6 h-6 text-red-500" />,
      title: 'Professional Report & Thesis Design',
    },
    {
      icon: <Presentation className="w-6 h-6 text-red-500" />,
      title: 'Investor Pitch Deck Design',
    },
    {
      icon: <Linkedin className="w-6 h-6 text-red-500" />,
      title: 'LinkedIn Profile Overhaul',
    },
    {
      icon: <Users className="w-6 h-6 text-red-500" />,
      title: '1:1 Career Counseling (for CS/IT Students)',
    },
  ];

  return (
    <section className="bg-black text-white p-4 sm:p-8 font-sans">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-sm uppercase font-bold text-red-500 tracking-widest">Services</h2>
          <h1 className="text-5xl font-bold mt-2">What I Offer</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Dynamic Tech Image Column */}
          <div className="w-full h-full min-h-[400px]">
            <img 
              src="https://placehold.co/600x800/1a202c/dc2626?text=Tech+Services" 
              alt="Dynamic Tech Services"
              className="w-full h-full object-cover rounded-lg shadow-2xl"
            />
          </div>

          {/* Services List Column */}
          <div>
            <ul className="space-y-6">
              {servicesList.map((service, index) => (
                <li key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-2 bg-gray-800 rounded-full">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{service.title}</h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
