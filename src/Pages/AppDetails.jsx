import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import useAllApps from '../hooks/useAllApps';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AppDetails = () => {
  const { id } = useParams();
  const { appCards, loading, error } = useAllApps();
  const [selectedRating, setSelectedRating] = useState(null);

  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (error) return <div className="p-4 text-center text-red-600">Error loading app</div>;

  const currentApp = appCards.find(app => app.id === parseInt(id));
  if (!currentApp) return <div className="p-4 text-center">App not found</div>;

  const { title, image, description, downloads, reviews, ratingAvg, ratings, size } = currentApp;
  const maxCount = Math.max(...ratings.map(r => r.count));
  const calculateBarWidth = (count) => `${(count / maxCount) * 100}%`;

  const handleAddToInstall = () => {
    const existingList = JSON.parse(localStorage.getItem('Install')) || [];
    const alreadyInstalled = existingList.some(app => app.id === currentApp.id);

    if (alreadyInstalled) {
      toast.info(`${title} is already installed.`, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
      return;
    }

    const updatedList = [...existingList, currentApp];
    localStorage.setItem('Install', JSON.stringify(updatedList));
    toast.success(`${title} installed successfully!`, {
      position: "top-right",
      autoClose: 3000,
      theme: "colored",
    });
  };

  return (
    <div className="p-6 md:p-10 bg-white rounded-3xl shadow-lg max-w-4xl mx-auto my-8">

      <div className="flex flex-col md:flex-row items-start md:items-center mb-10 border-b pb-6">
        <figure className="w-24 h-24 md:w-32 md:h-32 mr-6 mb-4 md:mb-0 shrink-0">
          <img
            src={`/images/${image}`} 
            alt={title}
            className="rounded-2xl w-full h-full object-cover shadow-md"
          />
        </figure>

        <div className="flex-grow">
          <h1 className="text-3xl font-bold mb-2">{title}</h1>
          <div className="flex space-x-6 text-center text-sm">
            <div>
              <p className="text-2xl font-bold text-gray-800">{downloads}M</p>
              <p className="text-gray-500">Downloads</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-gray-800">{ratingAvg}</p>
              <p className="text-gray-500">Rating</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-gray-800">{reviews}</p>
              <p className="text-gray-500">Reviews</p>
            </div>
          </div>

          <button
            onClick={handleAddToInstall}
            className="mt-4 btn bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-xl transition duration-200"
          >
            Install | {size}
          </button>
        </div>
      </div>

      
      <h2 className="text-xl font-bold mb-4">Ratings</h2>
      <div className="mb-4">
        {ratings.map((r, index) => (
          <div
            key={index}
            className={`flex items-center space-x-4 mb-2 cursor-pointer rounded-lg p-1 transition ${
              selectedRating?.name === r.name ? 'bg-blue-100' : ''
            } hover:bg-blue-50`}
            onMouseEnter={() => setSelectedRating(r)}
            onMouseLeave={() => setSelectedRating(null)}
          >
            <span className="text-sm font-medium w-12 text-gray-600">{r.name}</span>
            <div className="flex-grow bg-gray-200 rounded-full h-2">
              <div
                className="bg-orange-400 h-2 rounded-full"
                style={{ width: calculateBarWidth(r.count) }}
              ></div>
            </div>
            <span className="text-sm text-gray-500 w-12 text-right hidden md:block">
              {r.count.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      
      {selectedRating && (
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 mb-6 shadow-sm transition">
          <h3 className="font-semibold text-gray-800 mb-2">{selectedRating.name} Details</h3>
          <p className="text-gray-600">
            Number of ratings: {selectedRating.count.toLocaleString()}
          </p>
         
        </div>
      )}

      
      <h2 className="text-xl font-bold mb-4">Description</h2>
      <div className="space-y-4 text-gray-700 text-base leading-relaxed">
        <p>{description}</p>
      </div>

      <ToastContainer />
    </div>
  );
};

export default AppDetails;
