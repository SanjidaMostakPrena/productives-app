import React from 'react';

const Built = ({ title, stats }) => {
  return (
    <section className="stats-section bg-[#9F62F2]">
 
      <div className="text-center py-8"> 
        <h2 className="text-4xl font-bold text-white">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 text-center">
        {stats.map((stat, index) => (
          <div key={index} className="p-6">
            <p className="text-xl font-semibold text-white mb-1">{stat.title}</p>
            <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
            <p className="text-white">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Built;
