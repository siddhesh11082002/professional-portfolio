import React from 'react';
import { BookOpen } from 'lucide-react';

// A new card-based component for displaying each education entry
const EducationCard = ({ year, title, institution, description, icon, animationDelay }) => {
  return (
    <div
      className="education-card bg-gray-900 border border-gray-700 rounded-lg p-6 w-full sm:w-2/3 md:w-1/2 lg:max-w-md flex-shrink-0"
      style={{ animationDelay }}
    >
      <div className="flex items-start mb-4">
        <div className="p-3 bg-gray-800 rounded-full mr-4 mt-1">
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-2xl font-bold text-gray-400">{year}</p>
          <h3 className="text-xl font-bold text-white">{title}</h3>
        </div>
      </div>
      <div className="pl-16">
        <p className="text-md font-medium text-gray-400 mb-2">{institution}</p>
        <p className="text-sm text-red-500 font-semibold leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default function Education() {
  // Data extracted directly from your resume
  const educationData = [
    {
      year: '2025',
      title: 'B.Tech in Computer Engineering',
      institution: 'Pimpri Chinchwad College of Engineering (PCCOE), Pune',
      description: 'CGPA: 8.23',
      icon: <BookOpen className="w-6 h-6 text-red-500" />,
    },
    {
      year: '2022',
      title: 'Diploma in Computer Engineering',
      institution: 'Yashwantrao Bhonsale Polytechnic, Sindhudurg',
      description: 'Percentage: 91.26%',
      icon: <BookOpen className="w-6 h-6 text-red-500" />,
    },
  ];

  return (
    <>
      {/* CSS for the fade-in-up animation */}
      <style>{`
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
        .education-card {
          opacity: 0; /* Start hidden */
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>

      <section className="bg-black text-white p-4 sm:p-8 font-sans overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
              <h2 className="text-sm uppercase font-bold text-red-500 tracking-widest">Education</h2>
              <h1 className="text-5xl font-bold mt-2">My Qualifications</h1>
          </div>
          
          {/* Horizontal layout for the education cards */}
          <div className="flex flex-col md:flex-row justify-center items-stretch gap-8">
            {educationData.map((item, index) => (
              <EducationCard
                key={index}
                {...item}
                animationDelay={`${index * 0.2}s`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

