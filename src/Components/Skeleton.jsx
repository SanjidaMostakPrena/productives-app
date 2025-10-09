import React from 'react';

const Skeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-9">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col gap-4">
          {/* Animated boxes */}
          <div className="skeleton animate-pulse h-[300px] w-full rounded-md bg-gray-300"></div>
          <div className="skeleton animate-pulse h-[300px] w-3/4 rounded-md bg-gray-300"></div>
          <div className="skeleton animate-pulse h-[300px] w-full rounded-md bg-gray-300"></div>
          <div className="skeleton animate-pulse h-[300px] w-full rounded-md bg-gray-300"></div>
          <div className="skeleton animate-pulse h-[300px] w-1/2 rounded-md bg-gray-300"></div>
        </div>
      ))}
    </div>
  );
};

export default Skeleton;
