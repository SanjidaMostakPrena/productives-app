
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Banner1 from '../Components/Banner1/Banner1';
import useAllApps from '../hooks/useAllApps';
import AppCard from '../Components/AppCard';

const Allapp = () => {
  const { appCards } = useAllApps();
  const [search, setsearch] = useState('');

  const term = search.trim().toLowerCase();

  const searchapps = term
    ? appCards.filter(app =>
        (app.title || app.name || app.companyName || '')
          .toLowerCase()
          .includes(term)
      )
    : appCards;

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
            onChange={e => setsearch(e.target.value)}
            type="search"
            placeholder="Search"
            className="input  input-bordered w-full max-w-xs"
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
