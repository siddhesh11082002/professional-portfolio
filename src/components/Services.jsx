import React, { useState, useEffect, useRef } from 'react';

// --- Cloudinary SDK Imports ---
import { AdvancedImage, responsive, lazyload, placeholder } from '@cloudinary/react';
import { Cloudinary } from "@cloudinary/url-gen";
import { fill } from "@cloudinary/url-gen/actions/resize";

// --- Other Imports ---
import SectionHeader from './SectionHeader';
import { 
  Code, FileText, Camera, Globe, Palette, 
  BookOpen, Presentation, Linkedin, Users 
} from 'lucide-react';


// --- THE MISSING ServiceItem COMPONENT ---
// This component needs to be defined in your file.
const ServiceItem = ({ icon, title, index }) => {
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

  return (
    <li
      ref={ref}
      className={`flex items-start space-x-4 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex-shrink-0 p-2 bg-gray-800 rounded-full">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
    </li>
  );
};


// --- Main Services Component ---
export default function Services() {
  const cld = new Cloudinary({
    cloud: {
      cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
    }
  });

  const myImage = cld.image('tech_services_image_y4nesa');
  myImage.resize(fill().width(600).height(800).gravity('auto'));

  const servicesList = [
    { icon: <Code className="w-6 h-6 text-red-500" />, title: 'Academic & Final Year AI Projects' },
    { icon: <FileText className="w-6 h-6 text-red-500" />, title: 'Technical Resume & CV Design' },
    { icon: <Camera className="w-6 h-6 text-red-500" />, title: 'Photo/Video Editing' },
    { icon: <Globe className="w-6 h-6 text-red-500" />, title: 'Website Development' },
    { icon: <Palette className="w-6 h-6 text-red-500" />, title: 'Brand Identity & Logo Design' },
    { icon: <BookOpen className="w-6 h-6 text-red-500" />, title: 'Professional Report & Thesis Design' },
    { icon: <Presentation className="w-6 h-6 text-red-500" />, title: 'Investor Pitch Deck Design' },
    { icon: <Linkedin className="w-6 h-6 text-red-500" />, title: 'LinkedIn Profile Overhaul' },
    { icon: <Users className="w-6 h-6 text-red-500" />, title: '1:1 Career Counseling (for CS/IT Students)' },
  ];

  return (
    <section className="bg-black text-white py-20 font-sans overflow-hidden">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionHeader subtitle="Services" title="What I Offer" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-12">
          {/* Image Column */}
          <div className="w-full h-full min-h-[400px]">
            <AdvancedImage 
              cldImg={myImage} 
              className="w-full h-full object-cover rounded-lg shadow-2xl"
              plugins={[
                responsive({ steps: [400, 600, 800] }), 
                lazyload(),
                placeholder({ mode: 'blur' })
              ]}
            />
          </div>

          {/* Services List Column */}
          <div>
            <ul className="space-y-6">
              {servicesList.map((service, index) => (
                <ServiceItem
                  key={service.title}
                  icon={service.icon}
                  title={service.title}
                  index={index}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}