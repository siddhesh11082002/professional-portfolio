import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from './SectionHeader';

import railwayPortalimage from '../assets/portfolio/project-image.png';
import bloodProject from '../assets/portfolio/blood-project.jpg';
import blockchainProject from '../assets/portfolio/blockchain-project.webp';
import weatherProject from '../assets/portfolio/weather-project.webp';
import taskManager from '../assets/portfolio/task-project.jpg';
import crmProject from '../assets/portfolio/crm-project.jpg';
import visitingCard from '../assets/portfolio/1.png';
import visitingCard2 from '../assets/portfolio/2.png';
import resume1 from '../assets/portfolio/r1.jpg';
import resume2 from '../assets/portfolio/r2.jpg';

// A reusable card component for each portfolio item
const PortfolioItem = ({ item }) => (
  <div className="group relative overflow-hidden rounded-lg h-full">
    <img
      src={item.imageUrl}
      alt={item.title}
      className="h-full w-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex flex-col justify-center items-center p-4 text-center">
      <h3 className="text-lg font-bold text-white">{item.title}</h3>
      <p className="text-sm text-red-500">{item.category}</p>
    </div>
  </div>
);

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const portfolioItems = useMemo(
    () => [
      { title: 'Blockchain Certificate Verification', category: 'Full-Stack', imageUrl: blockchainProject, className: '' },
      { title: 'Railway Community Portal', category: 'Frontend', imageUrl: railwayPortalimage, className: '' },
      { title: 'Blood Bank Management System', category: 'Full-Stack', imageUrl: bloodProject, className: '' },
      { title: 'Full-Stack Task Manager', category: 'Full-Stack', imageUrl: taskManager, className: '' },
      { title: 'CRM REST API', category: 'Backend', imageUrl: crmProject, className: '' },
      { title: 'Weather Dashboard', category: 'Frontend', imageUrl: weatherProject, className: 'row-span-2' },
      { title: 'Visiting Card (v1)', category: 'Other', imageUrl: visitingCard, className: '' },
      { title: 'Visiting Card (v2)', category: 'Other', imageUrl: visitingCard2, className: '' },
      { title: 'Resume (v1)', category: 'Other', imageUrl: resume1, className: '' },
      { title: 'Resume (v2)', category: 'Other', imageUrl: resume2, className: '' },
    ],
    []
  );

  const filteredItems = useMemo(() => {
    if (filter === 'All') return portfolioItems;
    return portfolioItems.filter((item) => item.category === filter);
  }, [filter, portfolioItems]);

  // Filters are now synced with the available data
  const filters = ['All', 'Full-Stack', 'Frontend', 'Backend', 'Other'];

  return (
    <section id="portfolio" className="bg-black text-white py-20 font-sans">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionHeader subtitle="Portfolio" title="My Recent Work" />

        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-2 sm:gap-4 mb-12">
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

        {/* Portfolio Grid with Framer Motion */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[24rem]">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.title + index} // ✅ Fixed unique key issue
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className={item.className} // Apply grid-spanning class here
              >
                <PortfolioItem item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}