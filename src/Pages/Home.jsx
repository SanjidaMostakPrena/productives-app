// import React, { useState, useEffect } from "react";
import Banner from "../Components/Banner/Banner.jsx";
import useAllApps from "../hooks/useAllApps.js";
import { Link } from "react-router-dom";
import AppCard from "../Components/AppCard.jsx";
import Skeleton from "../Components/Skeleton.jsx";
import { useEffect, useState } from "react";

const Home = () => {
  const { appCards = [] } = useAllApps();
  const [loading, setLoading] = useState(true);

  // Simulate loading when fetching apps
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [appCards]);

  const featuredApps = appCards.slice(0, 8);
  console.log(appCards);

  return (
    <div className="">
      <Banner />
      <div className="text-center justify-center mb-2">
        <h1 className="text-[#001931] font-bold text-[40px]">Trending Apps</h1>
        <p className="text-[#627382] text-[20px]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          <Skeleton />
        ) : (
          featuredApps.map((app) => <AppCard key={app.id} app={app} />)
        )}
      </div>

      <div className="text-center justify-center mt-6 py-6">
        <Link
          to="/apps"
          className="btn text-white w-[145px] p-2 bg-gradient-to-bl from-violet-500 to-fuchsia-500"
        >
          Show All
        </Link>
      </div>
    </div>
  );
};

export default Home;
