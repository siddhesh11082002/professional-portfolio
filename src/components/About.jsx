import React from 'react';
import siddheshProfile from '../assets/about-profile.png';
import SectionHeader from './SectionHeader'; // Import the new component

const About = () => {
  return (
    <section id="about" className="py-20 bg-black text-white">
      <div className="container mx-auto px-6 md:px-12">
        {/* Use the reusable SectionHeader component */}
        <SectionHeader subtitle="INTRODUCTION" title="ABOUT ME" />

        <div className="lg:flex items-center justify-center">
          <div className="lg:w-1/3 mb-10 lg:mb-0">
            <img 
              src={siddheshProfile}
              alt="Siddhesh Talawadekar" 
              className="rounded-lg shadow-2xl mx-auto" 
              loading="lazy" 
            />
          </div>
          <div className="lg:w-1/2 lg:ml-16 text-left">
            <p className="text-gray-300 leading-relaxed mb-6">
              Hello! I'm Siddhesh Talawadekar, a detail-oriented Computer Engineering graduate passionate about building robust full-stack applications.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              I specialize in creating seamless user experiences with <span className="text-red-400 font-bold">React.js</span> on the front-end, powered by scalable and secure back-ends built with <span className="text-red-400 font-bold">Java</span> and the <span className="text-red-400 font-bold">Spring Boot</span> framework. My experience spans from freelance web development to complex projects like blockchain-based systems, always with a focus on clean code and impactful solutions.
            </p>
            
            {/* Wrapper for the two new buttons */}
            <div className="flex space-x-4 mt-8">
              <a 
                href="/general_Resume.pdf" //D:\project\myPortfolio\src\assets\resume\general_Resume.pdf
                download="Siddhesh-Talawadekar-CV.pdf"
                className="bg-red-500 text-white py-3 px-6 rounded font-bold hover:bg-red-600 transition-colors duration-300"
              >
                DOWNLOAD CV
              </a>
              <a 
                href="#contact" 
                className="bg-gray-700 text-white py-3 px-6 rounded font-bold hover:bg-gray-600 transition-colors duration-300"
              >
                CONTACT ME
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;