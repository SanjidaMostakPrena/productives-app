import React, { useEffect, useState, useMemo } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const parseSize = (sizeStr) => {
  if (!sizeStr) return 0;
  const match = sizeStr.match(/(\d+\.?\d*)\s*(MB|GB|KB)/i);
  if (!match) return 0;
  const value = parseFloat(match[1]);
  const unit = match[2]?.toUpperCase();
  if (unit === 'GB') return value * 1024;
  if (unit === 'MB') return value;
  if (unit === 'KB') return value / 1024;
  return 0;
};

const Install = () => {
  const [installList, setInstallList] = useState([]);
  const [sortOrder, setSortOrder] = useState('none');

  useEffect(() => {
    const saveList = JSON.parse(localStorage.getItem('Install'));
    setInstallList(saveList?.length ? saveList : []);
  }, []);

  const handleUninstall = (appId) => {
    const appToRemove = installList.find(app => app.id === appId);
    const updatedList = installList.filter(app => app.id !== appId);
    setInstallList(updatedList);
    localStorage.setItem('Install', JSON.stringify(updatedList));

    toast.success(`${appToRemove.title} uninstalled successfully!`, {
      position: "top-right",
      autoClose: 3000,
      theme: "colored",
    });
  };

  const sortedList = useMemo(() => {
    let list = [...installList];
    if (sortOrder === 'size-desc') list.sort((a,b) => parseSize(b.size) - parseSize(a.size));
    if (sortOrder === 'size-asc') list.sort((a,b) => parseSize(a.size) - parseSize(b.size));
    return list;
  }, [installList, sortOrder]);

  return (
     <div className='p-6 md:p-12 min-h-screen bg-gray-50 font-sans'>

      
     <div className="flex justify-center text-center mb-6">
         <div className='flex flex-col text-center'>
          <h1 className='text-3xl font-bold text-gray-800'>
            Your Installed Apps
          </h1>
           <p className='text-gray-500 mt-1 text-sm'>
             Explore All Trending Apps on the Market developed by us
          </p>
         </div>

      </div>


       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 pb-2">

        <h2 className='text-lg font-semibold text-gray-700 mb-2 sm:mb-0'>
           {installList.length} Apps Found
        </h2>


       <label className='flex items-center text-sm'>
          <span className='font-medium mr-2 whitespace-nowrap text-gray-600'></span>
          <select
            className='select select-sm  rounded-lg text-sm appearance-none pr-8 cursor-pointer '
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
          >
            <option value="none">Sort By Size</option>
            <option value="size-desc">Size: High → Low</option>
            <option value="size-asc">Size: Low → High</option>
          </select>
        </label>
      </div>


      <div className='space-y-4'>
      {sortedList.map((p) => (
  <div key={p.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-white shadow-sm cursor-pointer hover:bg-gray-50 transition ease-in-out">
    
    <div className="flex items-center flex-grow min-w-0">
      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 mr-4">
        <img src={`/images/${p.image}`} alt={p.title} className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-col truncate">
        <h3 className="font-medium text-lg text-gray-800 hover:text-blue-600 transition truncate">{p.title}</h3>
        <div className="flex flex-wrap items-center text-xs text-gray-500 mt-1">
          <span className="mr-3 flex items-center"><span className="text-yellow-500">⭐</span> {p.ratingAvg}</span>
          <span className="mr-3 text-gray-300 hidden sm:inline">|</span>
          <span className="mr-3 flex items-center"><span className="text-green-500">⬇</span> {p.downloads}M</span>
          <span className="mr-3 text-gray-300 hidden sm:inline">|</span>
          <span className="text-gray-600 font-medium flex items-center"><span className="text-blue-500"></span> {p.size}</span>
        </div>
      </div>
    </div>

    <button
      onClick={(e) => { e.stopPropagation(); handleUninstall(p.id); }}
      className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 min-w-[100px] shadow-md"
    >
      Uninstall
    </button>
  </div>
))}

      </div>

      <ToastContainer />
    </div>
  );
};

export default Install;
