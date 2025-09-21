import React from 'react';
import siddheshProfile from '../assets/about-profile.png';

const About = () => {
  return (
    <section id="about" className="py-20 bg-black text-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center">
          <p className="text-red-500 font-semibold tracking-widest">INTRODUCTION</p>
          <h2 className="text-4xl font-bold mt-2 mb-12">ABOUT ME</h2>
        </div>
        <div className="lg:flex items-center justify-center">
          <div className="lg:w-1/3 mb-10 lg:mb-0">
            <img 
              src={siddheshProfile}
              alt="Siddhesh Talawadekar" 
              className="rounded-lg shadow-2xl mx-auto" 
            />
          </div>
          <div className="lg:w-1/2 lg:ml-16 text-left">
            <p className="text-gray-300 leading-relaxed mb-6">
              Hello! I'm Siddhesh Talawadekar, a detail-oriented Computer Engineering graduate passionate about building robust full-stack applications.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              I specialize in creating seamless user experiences with <span className="text-red-400 font-bold">React.js</span> on the front-end, powered by scalable and secure back-ends built with <span className="text-red-400 font-bold">Java</span> and the <span className="text-red-400 font-bold">Spring Boot</span> framework. My experience spans from freelance web development to complex projects like blockchain-based systems, always with a focus on clean code and impactful solutions.
            </p>
            <a href="#portfolio" className="bg-red-500 text-white py-3 px-6 rounded font-bold hover:bg-red-600 transition-colors duration-300">
              MY PORTFOLIO
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;