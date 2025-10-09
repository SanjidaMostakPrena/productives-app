import React, { useState } from 'react';
import Banner1 from '../Components/Banner1/Banner1';
import useAllApps from '../hooks/useAllApps';
import AppCard from '../Components/AppCard';
import appimg from '../../public/assets/App-Error.png';
import Skeleton from '../Components/Skeleton'; 

const Allapp = () => {
  const { appCards, loading } = useAllApps(); 
  const [search, setSearch] = useState('');

  const term = search.trim().toLowerCase();

  const searchapps = term
    ? appCards.filter(app =>
        (app.title || app.name || app.companyName || '')
          .toLowerCase()
          .includes(term)
      )
    : appCards;
  if (loading) {
    return (
      <div className="py-10">
        <Skeleton />
      </div>
    );
  }

  
  if (searchapps.length === 0) {
    return (
      <div>
        <div className="flex justify-between mb-4 mt-6">
          <h1 className="font-semibold text-lg">
            All Apps{' '}
            <span className="text-sm text-gray-500">
              ({searchapps.length}) APP Found
            </span>
          </h1>

          <label className="input">
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              type="search"
              placeholder="Search Apps"
              className="input input-bordered w-full max-w-xs"
            />
          </label>
        </div>

        <div className="bg-amber-50 min-h-screen flex flex-col justify-center items-center text-center">
          <img className="w-1/4" src={appimg} alt="Not Found" />
          <div className="text-center mt-4">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-700">
              Oops, app not found!
            </h1>
            <p className="mt-5 text-gray-500">
              The app you are searching for is not available.
            </p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <Banner1 />

      <div className="flex justify-between py-5 items-center">
        <p className="text-2xl font-semibold">
          <span>({searchapps.length}) Apps Found</span>
        </p>

        <label className="input">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="search"
            placeholder="Search"
            className="input input-bordered w-full max-w-xs"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-9">
        {searchapps.map(app => (
          <AppCard key={app.id} app={app} />
        ))}
      </div>
    </div>
  );
};

export default Allapp;
