import React from 'react';

const Skeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex w-52 flex-col gap-4">
          {/* Animated boxes */}
          <div className="skeleton animate-pulse h-[280px] w-full rounded-md bg-gray-300"></div>
          <div className="skeleton animate-pulse h-[30px] w-3/4 rounded-md bg-gray-300"></div>
          <div className="skeleton animate-pulse h-[20px] w-full rounded-md bg-gray-300"></div>
          <div className="skeleton animate-pulse h-[20px] w-full rounded-md bg-gray-300"></div>
          <div className="skeleton animate-pulse h-[20px] w-1/2 rounded-md bg-gray-300"></div>
        </div>
      ))}
    </div>
  );
};

export default Skeleton;
