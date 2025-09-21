import React from 'react';

const SectionHeader = ({ subtitle, title }) => {
  return (
    <div className="text-center mb-12">
      <p className="text-red-500 font-semibold tracking-widest uppercase">{subtitle}</p>
      <h2 className="text-4xl font-bold mt-2">{title}</h2>
    </div>
  );
};

export default SectionHeader;