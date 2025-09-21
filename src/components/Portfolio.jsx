import React, { useState, useMemo } from 'react';

import railwayPortalimage from '../assets/portfolio-project-image.png'
import bloodProject from '../assets/portfolio-blood-project.jpg'
import blockchainProject from '../assets/portfolio-blockchain-project.webp'
import weatherProject from '../assets/portfolio-weather-project.webp'

// A reusable card component for each portfolio item
const PortfolioItem = ({ item }) => (
  <div className={`group relative overflow-hidden rounded-lg ${item.className}`}>
    <img
      src={item.imageUrl}
      alt={item.title}
      className="h-full w-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex flex-col justify-center items-center p-4 text-center">
      <h3 className="text-lg font-bold text-white">{item.title}</h3>
      <p className="text-sm text-red-500">{item.category}</p>
    </div>
  </div>
);

// The main component for the portfolio gallery section
export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  // Data for portfolio items, categorized for filtering
  const portfolioItems = useMemo(() => [
    {
      title: 'Blockchain Certificate Verification',
      category: 'Full-Stack',
      imageUrl: blockchainProject,
      className: '',
    },
    {
      title: 'Railway Community Portals',
      category: 'Frontend',
      imageUrl: railwayPortalimage,
      className: '',
    },
    {
      title: 'Blood Bank Management System',
      category: 'Full-Stack',
      imageUrl: bloodProject,
      className: '',
    },
    {
      title: 'Full-Stack Task Manager',
      category: 'Full-Stack',
      imageUrl: 'https://placehold.co/600x400/000000/FFFFFF?text=Task+Manager',
      className: '',
    },
     {
      title: 'CRM REST API',
      category: 'Backend',
      imageUrl: 'https://placehold.co/600x400/000000/FFFFFF?text=CRM+API',
      className: '',
    },
    {
      title: 'Weather Dashboard',
      category: 'Frontend',
      imageUrl: weatherProject,
      className: 'row-span-2',
    },
  ], []);

  // Filtered items based on the current filter state
  const filteredItems = useMemo(() => {
    if (filter === 'All') {
      return portfolioItems;
    }
    return portfolioItems.filter(item => item.category === filter);
  }, [filter, portfolioItems]);

  const filters = ['All', 'Full-Stack', 'Frontend', 'Backend'];

  return (
    <section className="bg-black text-white p-4 sm:p-8 font-sans">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-sm uppercase font-bold text-red-500 tracking-widest">Portfolio</h2>
          <h1 className="text-5xl font-bold mt-2">My Recent Work</h1>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center space-x-2 sm:space-x-4 mb-12">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-4 py-2 text-sm sm:text-base font-semibold rounded-md transition-colors duration-300 ${
                filter === item
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[24rem]">
          {filteredItems.map((item, index) => (
            <PortfolioItem key={`${item.title}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

