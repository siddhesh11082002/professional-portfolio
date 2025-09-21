import React from 'react';
// Import your profile picture from the assets folder (path corrected)
import profilePhoto from '../assets/siddhesh-profile.png';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen bg-black text-white flex items-center justify-center py-20">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-center gap-12">
        
        {/* Left Side: Text Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <p className="text-lg md:text-xl text-red-500 font-bold tracking-wider">
            HELLO, MY NAME IS
          </p>
          <h1 className="text-5xl md:text-7xl font-bold mt-2 leading-tight">
            Siddhesh Talawadekar
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mt-4">
            Full-Stack Developer specializing in Java & Spring Boot.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block bg-red-500 text-white py-3 px-8 rounded font-bold hover:bg-red-600 transition-colors duration-300"
          >
            Contact Me
          </a>
        </div>

        {/* Right Side: Image */}
        <div className="md:w-1/3">
          <img 
            src={profilePhoto} 
            alt="Siddhesh Talawadekar" 
            className="rounded-full shadow-2xl border-4 border-gray-800"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;


