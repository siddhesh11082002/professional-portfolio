import React from 'react';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-400 font-sans p-8 sm:p-12">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-sm uppercase font-bold text-red-500 tracking-widest">How can we help you?</h2>
          <h1 className="text-5xl font-bold mt-2 text-white">Get In Touch</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-12">
          <div className="flex flex-col items-center">
            <Phone className="w-8 h-8 text-red-500 mb-3" />
            <h3 className="font-bold text-white text-lg">Phone</h3>
            <a href="tel:+919373341186" className="hover:text-red-500 transition-colors">+91 9373341186</a>
          </div>
          <div className="flex flex-col items-center">
            <Mail className="w-8 h-8 text-red-500 mb-3" />
            <h3 className="font-bold text-white text-lg">Email</h3>
            <a href="mailto:siddheshkt11@gmail.com" className="hover:text-red-500 transition-colors">siddheshkt11@gmail.com</a>
          </div>
           <div className="flex flex-col items-center">
            <div className="w-8 h-8 text-red-500 mb-3 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <h3 className="font-bold text-white text-lg">Address</h3>
            <p>Pune, India</p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 sm:mb-0">
            Copyright &copy; {currentYear} Siddhesh Talawadekar. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="https://linkedin.com/siddheshkt11" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-500 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="https://github.com/siddhesh11082002" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-500 transition-colors">
              <Github className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
