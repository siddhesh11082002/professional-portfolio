import React, { useState, useEffect, useRef } from 'react';
import SectionHeader from './SectionHeader';
import { 
  Code, FileText, Camera, Globe, Palette, 
  BookOpen, Presentation, Linkedin, Users 
} from 'lucide-react';

// Import your local images (adjust paths as needed)
import AIProject from '../assets/carouselImages/AI-Projects.jpg';
import CVDesign from '../assets/carouselImages/CV-Design.jpeg';
import PhotoVideoEditing from '../assets/carouselImages/Photo-Video-Editing.jpg';
import WebsiteDevelopment from '../assets/carouselImages/Website-Development.jpg';
import WebsiteDevelopment1 from '../assets/carouselImages/Website-Development-2.jpg';
import LogoDesign from '../assets/carouselImages/Logo-Design.jpg';
import ThesisDesign from '../assets/carouselImages/Thesis-Design.jpg';
import DeckDesign from '../assets/carouselImages/Deck-Design.jpg';
import LinkedInProfile from '../assets/carouselImages/LinkedIn-Profile.jpg';

// ServiceItem Component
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

// Main Services Component
export default function Services() {
  // Array of imported images for the carousel
  const carouselImages = [
    AIProject,
    CVDesign,
    PhotoVideoEditing,
    WebsiteDevelopment,
    WebsiteDevelopment1,
    LogoDesign,
    ThesisDesign,
    DeckDesign,
    LinkedInProfile
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const carouselRef = useRef(null);

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  // Handle manual navigation
  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  const goToPrevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? carouselImages.length - 1 : prevIndex - 1
    );
  };

  const goToNextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
    );
  };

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
    <section id="services" className="bg-black text-white py-20 font-sans overflow-hidden">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionHeader subtitle="Services" title="What I Offer" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-12">
          {/* Image Carousel Column */}
          <div className="w-full h-full min-h-[400px] relative rounded-lg overflow-hidden shadow-2xl" ref={carouselRef}>
            {/* Carousel Images */}
            {carouselImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={image}
                  alt={`Service ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            
            {/* Carousel Navigation Dots */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentImageIndex ? 'bg-red-500' : 'bg-white/50'
                  }`}
                  onClick={() => goToImage(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            
            {/* Navigation Arrows */}
            <button
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-red-500 transition-colors duration-300"
              onClick={goToPrevImage}
              aria-label="Previous slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-red-500 transition-colors duration-300"
              onClick={goToNextImage}
              aria-label="Next slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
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