// import React, { useEffect, useState, useMemo } from 'react';

// // Utility function to parse the size string into a comparable number (in MB)
// // This is necessary for the sorting logic to work correctly on '258 MB' strings.
// const parseSize = (sizeStr) => {
//   if (!sizeStr) return 0;
//   // Use a regex to find the number and the unit
//   const match = sizeStr.match(/(\d+\.?\d*)\s*(MB|GB|KB)/i);
//   if (!match) return 0;

//   const value = parseFloat(match[1]);
//   const unit = match[2]?.toUpperCase();

//   if (unit === 'GB') return value * 1024;
//   if (unit === 'MB') return value;
//   if (unit === 'KB') return value / 1024;

//   return 0;
// };

// const Install = () => {
//   const [installList, setInstallList] = useState([]);
//   // Fixed typo from 'setSortOder' to 'setSortOrder'
//   const [sortOrder, setSortOrder] = useState('none');

//   useEffect(() => {
//     // Dummy Data to match the image structure and ensure the UI renders correctly on initial load
//     const dummyData = [
//       { id: 1, title: 'Focus For Productivity', ratingAvg: 4.5, downloads: 9, size: '258 MB', image: 'placeholder-1' },
//       { id: 2, title: 'Design Toolkit Pro', ratingAvg: 4.8, downloads: 12, size: '1.2 GB', image: 'placeholder-2' },
//       { id: 3, title: 'Daily Meditation Guide', ratingAvg: 4.2, downloads: 5, size: '89 MB', image: 'placeholder-3' },
//       { id: 4, title: 'Code Editor Lite', ratingAvg: 4.0, downloads: 2, size: '15 MB', image: 'placeholder-4' },
//       { id: 5, title: 'Project Management Hub', ratingAvg: 4.6, downloads: 15, size: '320 MB', image: 'placeholder-5' },
//     ];

    
//     const saveList = JSON.parse(localStorage.getItem('Install'));
//     if (saveList && saveList.length > 0) {
//       setInstallList(saveList);
//     } else {
      
//       setInstallList(dummyData);
//     }
//   }, []);

//   const handleCardClick = (appId) => {
//     console.log(`Card clicked for app ID: ${appId}. This would navigate to the App Details page.`);
//   };

  
//   const handleUninstall = (appId) => {
//     console.log(`Uninstalling app ID: ${appId}`);

    
//     const updatedList = installList.filter(app => app.id !== appId);
//     setInstallList(updatedList);
    
//   };

  
//   const sortedList = useMemo(() => {
//     let list = [...installList];

//     if (sortOrder === 'size-desc') {
      
//       list.sort((a, b) => parseSize(b.size) - parseSize(a.size));
//     } else if (sortOrder === 'size-asc') {
      
//       list.sort((a, b) => parseSize(a.size) - parseSize(b.size));
//     }

//     return list;
//   }, [installList, sortOrder]);


//   return (
    
//     <div className='p-6 md:p-12 min-h-screen bg-gray-50 font-sans'>

      
//       <div className="flex justify-center text-center mb-6">
//         <div className='flex flex-col text-center'>
//           <h1 className='text-3xl font-bold text-gray-800'>
//             Your Installed Apps
//           </h1>
//           <p className='text-gray-500 mt-1 text-sm'>
//             Explore All Trending Apps on the Market developed by us
//           </p>
//         </div>

//       </div>


//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 pb-2">

//         <h2 className='text-lg font-semibold text-gray-700 mb-2 sm:mb-0'>
//           {installList.length} Apps Found
//         </h2>


//         <label className='flex items-center text-sm'>
//           <span className='font-medium mr-2 whitespace-nowrap text-gray-600'>Sort by:</span>
//           <select
//             className='select select-sm border-gray-300 rounded-lg text-sm appearance-none pr-8 cursor-pointer shadow-sm hover:border-gray-400 focus:ring-2 focus:ring-blue-500'
//             value={sortOrder}
//             onChange={e => setSortOrder(e.target.value)}
//           >
//             <option value="none">Default Order</option>
//             <option value="size-desc">Size: High → Low</option>
//             <option value="size-asc">Size: Low → High</option>
//           </select>
//         </label>
//       </div>


//       <div className='space-y-4'>
//         {sortedList.map((p) => (
//           <div
//             key={p.id}

//             onClick={() => handleCardClick(p.id)}

//             className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-white shadow-sm cursor-pointer hover:bg-gray-50 transition ease-in-out"
//           >

//             <div className="flex items-center flex-grow min-w-0">

//               <div className="w-12 h-12 bg-blue-500/10 border border-blue-600/20 rounded-xl flex-shrink-0 mr-4 flex items-center justify-center">

//                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-app-window text-blue-600">
//                   <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
//                   <line x1="3" x2="21" y1="9" y2="9" />
//                   <line x1="8" x2="8" y1="6" y2="6" />
//                   <line x1="12" x2="12" y1="6" y2="6" />
//                 </svg>
//               </div>


//               <div className='flex flex-col truncate'>
//                 <h3 className="font-medium text-lg text-gray-800 hover:text-blue-600 transition truncate">{p.title}</h3>
//                 <div className='flex flex-wrap items-center text-xs text-gray-500 mt-1'>

//                   <span className='mr-3 flex items-center'>
//                     <span className='text-yellow-500'>⭐</span> {p.ratingAvg}
//                   </span>
//                   <span className='mr-3 text-gray-300 hidden sm:inline'>|</span>

//                   <span className='mr-3 flex items-center'>
//                     <span className='text-green-500'>⬇</span> {p.downloads}M
//                   </span>
//                   <span className='mr-3 text-gray-300 hidden sm:inline'>|</span>
//                   {/* Size */}
//                   <span className='text-gray-600 font-medium flex items-center'>
//                     <span className='text-blue-500'>💾</span> {p.size}
//                   </span>
//                 </div>
//               </div>
//             </div>


//             <button

//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleUninstall(p.id);
//               }}
//               className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 min-w-[100px] shadow-md"
//             >
//               Uninstall
//             </button>
//           </div>
//         ))}


//         {installList.length === 0 && (
//           <p className='text-center text-gray-500 py-10'>You have no apps installed.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Install;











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
          <span className='font-medium mr-2 whitespace-nowrap text-gray-600'>Sort by:</span>
          <select
            className='select select-sm border-gray-300 rounded-lg text-sm appearance-none pr-8 cursor-pointer shadow-sm hover:border-gray-400 focus:ring-2 focus:ring-blue-500'
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value)}
          >
            <option value="none">Default Order</option>
            <option value="size-desc">Size: High → Low</option>
            <option value="size-asc">Size: Low → High</option>
          </select>
        </label>
      </div>


      <div className='space-y-4'>
        {sortedList.map((p) => (
          <div
            key={p.id}

            onClick={() => handleCardClick(p.id)}

            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-white shadow-sm cursor-pointer hover:bg-gray-50 transition ease-in-out"
          >

            <div className="flex items-center flex-grow min-w-0">

              <div className="w-12 h-12 bg-blue-500/10 border border-blue-600/20 rounded-xl flex-shrink-0 mr-4 flex items-center justify-center">

                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-app-window text-blue-600">
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                  <line x1="3" x2="21" y1="9" y2="9" />
                  <line x1="8" x2="8" y1="6" y2="6" />
                  <line x1="12" x2="12" y1="6" y2="6" />
                </svg>
              </div>


              <div className='flex flex-col truncate'>
                <h3 className="font-medium text-lg text-gray-800 hover:text-blue-600 transition truncate">{p.title}</h3>
                 <div className='flex flex-wrap items-center text-xs text-gray-500 mt-1'>

                   <span className='mr-3 flex items-center'>
                    <span className='text-yellow-500'>⭐</span> {p.ratingAvg}
                  </span>
                  <span className='mr-3 text-gray-300 hidden sm:inline'>|</span>

                  <span className='mr-3 flex items-center'>
                    <span className='text-green-500'>⬇</span> {p.downloads}M                  </span>
                  <span className='mr-3 text-gray-300 hidden sm:inline'>|</span>
                  {/* Size */}
                  <span className='text-gray-600 font-medium flex items-center'>
                    <span className='text-blue-500'>💾</span> {p.size}
                  </span>
                </div>
              </div>
            </div>


            <button

              onClick={(e) => {
                e.stopPropagation();
                handleUninstall(p.id);
              }}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 min-w-[100px] shadow-md"
            >
              Uninstall
            </button>
          </div>
        ))}


        {installList.length === 0 && (
          <p className='text-center text-gray-500 py-10'>You have no apps installed.</p>
        )}
      </div>

      <ToastContainer />
    </div>
  );
};

export default Install;
