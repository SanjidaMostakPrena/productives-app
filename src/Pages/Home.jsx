import React from 'react';
import Banner from '../Components/Banner/Banner.jsx';
import Built from '../Components/Built/Built.jsx';
import { useLoaderData } from 'react-router-dom'; 

const Home = () => {
  const products = useLoaderData(); 

  const statData = [
    { title: "Total Downloads", value: "29.6M", label: "21% more than last month" },
    { title: "Total Reviews", value: "906K", label: "46% more than last month" },
    { title: "Active Apps", value: "132+", label: "31 more will Launch" },
  ];

  return (
    <div>
      <Banner />
      <Built title="Trusted by Millions, Built for You" stats={statData} />
    </div>
  );
};

export default Home;
